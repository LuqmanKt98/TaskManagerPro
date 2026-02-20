using System.ComponentModel.DataAnnotations;

namespace TaskManagerPro.Server.Models;

public class Note
{
    public int Id { get; set; }

    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [StringLength(5000)]
    public string Content { get; set; } = string.Empty;

    public NoteColor Color { get; set; } = NoteColor.Yellow;

    public bool IsPinned { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Required FK: Note belongs to a User
    public int UserId { get; set; }
    public virtual User User { get; set; } = null!;

    // Optional FK: Note can optionally be linked to a Project
    public int? ProjectId { get; set; }
    public virtual Project? Project { get; set; }
}

public enum NoteColor
{
    Yellow = 0,
    Blue = 1,
    Green = 2,
    Pink = 3,
    Purple = 4,
    Orange = 5
}
