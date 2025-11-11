using BusinessCardApp.Server.DTOs;

namespace BusinessCardApp.Server.Services
{
    public interface IBusinessCardService
    {
        Task<BusinessCardReadDto> CreateAsync(BusinessCardCreateDto dto);
        Task<IEnumerable<BusinessCardReadDto>> GetAllAsync();
        Task<IEnumerable<BusinessCardReadDto>> FilterAsync(string? name = null,string? email = null,string? phone = null,string? gender = null,DateTime? dob = null);
        Task<bool> DeleteAsync(Guid id);
        Task<byte[]> ExportToCsvAsync();
        Task<byte[]> ExportToXmlAsync();
        Task ImportFromXmlAsync(Stream fileStream);
    }
}
