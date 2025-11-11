using BusinessCardApp.Server.Data;
using BusinessCardApp.Server.DTOs;
using BusinessCardApp.Server.Models;
using CsvHelper;
using CsvHelper.Configuration;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using System.Globalization;
using System.Text;

namespace BusinessCardApp.Server.Services
{
    public class BusinessCardService : IBusinessCardService
    {
        private readonly AppDbContext _context;
        private readonly IValidator<BusinessCardCreateDto> _validator;

        public BusinessCardService(AppDbContext context, IValidator<BusinessCardCreateDto> validator)
        {
            _context = context;
            _validator = validator;
        }

        public async Task<BusinessCardReadDto> CreateAsync(BusinessCardCreateDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
                throw new FluentValidation.ValidationException(validationResult.Errors);

            var entity = new BusinessCard
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Gender = dto.Gender,
                DateOfBirth = dto.DateOfBirth,
                Email = dto.Email,
                Phone = dto.Phone,
                PhotoBase64 = dto.PhotoBase64,
                Address = dto.Address
            };

            _context.BusinessCards.Add(entity);
            await _context.SaveChangesAsync();

            return new BusinessCardReadDto
            {
                Id = entity.Id,
                Name = entity.Name,
                Gender = entity.Gender,
                DateOfBirth = entity.DateOfBirth,
                Email = entity.Email,
                Phone = entity.Phone,
                PhotoBase64 = entity.PhotoBase64,
                Address = entity.Address
            };
        }

        public async Task<IEnumerable<BusinessCardReadDto>> GetAllAsync()
        {
            var cards = await _context.BusinessCards.ToListAsync();

            return cards.Select(card => new BusinessCardReadDto
            {
                Id = card.Id,
                Name = card.Name,
                Gender = card.Gender,
                DateOfBirth = card.DateOfBirth,
                Email = card.Email,
                Phone = card.Phone,
                PhotoBase64 = card.PhotoBase64,
                Address = card.Address
            });
        }

        public async Task<IEnumerable<BusinessCardReadDto>> FilterAsync(
            string? name = null,
            string? email = null,
            string? phone = null,
            string? gender = null,
            DateTime? dob = null)
        {
            var query = _context.BusinessCards.AsQueryable();

            if (!string.IsNullOrWhiteSpace(name))
                query = query.Where(x => x.Name.Contains(name));

            if (!string.IsNullOrWhiteSpace(email))
                query = query.Where(x => x.Email.Contains(email));

            if (!string.IsNullOrWhiteSpace(phone))
                query = query.Where(x => x.Phone.Contains(phone));

            if (!string.IsNullOrWhiteSpace(gender))
                query = query.Where(x => x.Gender == gender);

            if (dob.HasValue)
                query = query.Where(x => x.DateOfBirth == dob.Value.Date);

            var result = await query.ToListAsync();

            return result.Select(card => new BusinessCardReadDto
            {
                Id = card.Id,
                Name = card.Name,
                Gender = card.Gender,
                DateOfBirth = card.DateOfBirth,
                Email = card.Email,
                Phone = card.Phone,
                PhotoBase64 = card.PhotoBase64,
                Address = card.Address
            });
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            var entity = await _context.BusinessCards.FindAsync(id);
            if (entity == null)
                return false;

            _context.BusinessCards.Remove(entity);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<byte[]> ExportToCsvAsync()
        {
            var cards = await _context.BusinessCards.ToListAsync();

            using var memoryStream = new MemoryStream();
            using var writer = new StreamWriter(memoryStream, Encoding.UTF8);
            using var csv = new CsvWriter(writer, new CsvConfiguration(CultureInfo.InvariantCulture)
            {
                HasHeaderRecord = true
            });

            csv.WriteRecords(cards);
            await writer.FlushAsync();

            return memoryStream.ToArray();
        }

        public async Task<byte[]> ExportToXmlAsync()
        {
            var cards = await _context.BusinessCards.ToListAsync();

            var serializer = new System.Xml.Serialization.XmlSerializer(typeof(List<BusinessCard>));
            using var memoryStream = new MemoryStream();
            serializer.Serialize(memoryStream, cards);
            return memoryStream.ToArray();
        }

        public async Task ImportFromXmlAsync(Stream fileStream)
        {
            try
            {

                var serializer = new System.Xml.Serialization.XmlSerializer(typeof(List<BusinessCard>));
                var cards = (List<BusinessCard>)serializer.Deserialize(fileStream)!;

                foreach (var card in cards)
                    card.Id = Guid.NewGuid();

                _context.BusinessCards.AddRange(cards);
                await _context.SaveChangesAsync();
            }
            catch (Exception ex)
            {

            }
        }
    }
}
