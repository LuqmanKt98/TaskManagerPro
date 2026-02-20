using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TaskManagerPro.Server.Data;
using TaskManagerPro.Server.Models;

namespace TaskManagerPro.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class NotesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NotesController(AppDbContext context)
        {
            _context = context;
        }

        private int GetCurrentUserId()
        {
            return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
        }

        // GET: api/notes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetNotes()
        {
            var userId = GetCurrentUserId();

            var notes = await _context.Notes
                .Where(n => n.UserId == userId)
                .Include(n => n.Project)
                .OrderByDescending(n => n.IsPinned)
                .ThenByDescending(n => n.UpdatedAt)
                .Select(n => new
                {
                    n.Id,
                    n.Title,
                    n.Content,
                    n.Color,
                    n.IsPinned,
                    n.CreatedAt,
                    n.UpdatedAt,
                    n.ProjectId,
                    ProjectName = n.Project != null ? n.Project.Name : null
                })
                .ToListAsync();

            return Ok(notes);
        }

        // GET: api/notes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetNote(int id)
        {
            var userId = GetCurrentUserId();

            var note = await _context.Notes
                .Where(n => n.Id == id && n.UserId == userId)
                .Include(n => n.Project)
                .Select(n => new
                {
                    n.Id,
                    n.Title,
                    n.Content,
                    n.Color,
                    n.IsPinned,
                    n.CreatedAt,
                    n.UpdatedAt,
                    n.ProjectId,
                    ProjectName = n.Project != null ? n.Project.Name : null
                })
                .FirstOrDefaultAsync();

            if (note == null)
                return NotFound();

            return Ok(note);
        }

        // POST: api/notes
        [HttpPost]
        public async Task<ActionResult<object>> CreateNote(CreateNoteRequest request)
        {
            var userId = GetCurrentUserId();

            var note = new Note
            {
                Title = request.Title,
                Content = request.Content,
                Color = request.Color,
                IsPinned = request.IsPinned,
                UserId = userId,
                ProjectId = request.ProjectId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Notes.Add(note);
            await _context.SaveChangesAsync();

            await _context.Entry(note).Reference(n => n.Project).LoadAsync();

            return CreatedAtAction(nameof(GetNote), new { id = note.Id }, new
            {
                note.Id,
                note.Title,
                note.Content,
                note.Color,
                note.IsPinned,
                note.CreatedAt,
                note.UpdatedAt,
                note.ProjectId,
                ProjectName = note.Project?.Name
            });
        }

        // PUT: api/notes/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateNote(int id, UpdateNoteRequest request)
        {
            var userId = GetCurrentUserId();

            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null)
                return NotFound();

            note.Title = request.Title;
            note.Content = request.Content;
            note.Color = request.Color;
            note.IsPinned = request.IsPinned;
            note.ProjectId = request.ProjectId;
            note.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // PATCH: api/notes/5/pin
        [HttpPatch("{id}/pin")]
        public async Task<IActionResult> TogglePin(int id)
        {
            var userId = GetCurrentUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null)
                return NotFound();

            note.IsPinned = !note.IsPinned;
            note.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return Ok(new { isPinned = note.IsPinned });
        }

        // DELETE: api/notes/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNote(int id)
        {
            var userId = GetCurrentUserId();
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);
            if (note == null)
                return NotFound();

            _context.Notes.Remove(note);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class CreateNoteRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public NoteColor Color { get; set; } = NoteColor.Yellow;
        public bool IsPinned { get; set; } = false;
        public int? ProjectId { get; set; }
    }

    public class UpdateNoteRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public NoteColor Color { get; set; } = NoteColor.Yellow;
        public bool IsPinned { get; set; } = false;
        public int? ProjectId { get; set; }
    }
}
