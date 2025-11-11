using BusinessCardApp.Server.DTOs;
using BusinessCardApp.Server.Services;
using CsvHelper;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;
using System.Xml.Serialization;

namespace BusinessCardApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BusinessCardsController : ControllerBase
    {
        private readonly IBusinessCardService _service;

        public BusinessCardsController(IBusinessCardService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] BusinessCardCreateDto dto)
        {
            if (dto == null)
                return BadRequest("Invalid data");

            var created = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var cards = await _service.GetAllAsync();
            return Ok(cards);
        }

        [HttpGet("filter")]
        public async Task<IActionResult> Filter([FromQuery] string? name, [FromQuery] string? email, [FromQuery] string? phone, [FromQuery] string? gender, [FromQuery] DateTime? dob)
        {
            var cards = await _service.FilterAsync(name, email, phone, gender, dob);
            return Ok(cards);
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var deleted = await _service.DeleteAsync(id);
            if (!deleted)
                return NotFound();

            return NoContent();
        }

        [HttpGet("export/csv")]
        public async Task<IActionResult> ExportCsv()
        {
            var fileBytes = await _service.ExportToCsvAsync();
            return File(fileBytes, "text/csv", "BusinessCards.csv");
        }

        [HttpGet("export/xml")]
        public async Task<IActionResult> ExportXml()
        {
            var fileBytes = await _service.ExportToXmlAsync();
            return File(fileBytes, "application/xml", "BusinessCards.xml");
        }

        [HttpPost("import/csv")]
        public async Task<IActionResult> ImportCsv(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            if (!file.FileName.EndsWith(".csv", StringComparison.OrdinalIgnoreCase))
                return BadRequest("Please upload a valid .csv file.");

            using var reader = new StreamReader(file.OpenReadStream());
            using var csv = new CsvReader(reader, CultureInfo.InvariantCulture);
            try
            {
                var records = csv.GetRecords<BusinessCardCreateDto>().ToList();
                foreach (var record in records)
                    await _service.CreateAsync(record);

                return Ok(new { success = true, count = records.Count });
            }
            catch (Exception ex)
            {
                return BadRequest("Invalid CSV format: " + ex.Message);
            }
        }

        [HttpPost("import/xml")]
        public async Task<IActionResult> ImportXml(IFormFile file)
        {
            using var reader = new StreamReader(file.OpenReadStream());
            var serializer = new XmlSerializer(typeof(List<BusinessCardCreateDto>), new XmlRootAttribute("BusinessCards"));
            var list = (List<BusinessCardCreateDto>?)serializer.Deserialize(reader);

            if (list == null || list.Count == 0)
                return BadRequest("No records found in XML.");

            foreach (var item in list)
                await _service.CreateAsync(item);

            return Ok(new { success = true, count = list.Count });
        }

    }
}
