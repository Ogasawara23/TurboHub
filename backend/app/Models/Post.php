<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Post extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id', 'content', 'media', 'location', 'hashtags',
    ];

    protected function casts(): array
    {
        return [
            'media' => 'array',
            'hashtags' => 'array',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class)->with('profile');
    }

    public function likes()
    {
        return $this->hasMany(PostLike::class);
    }

    public function comments()
    {
        return $this->hasMany(Comment::class)->with('user')->latest();
    }

    public function savedBy()
    {
        return $this->hasMany(SavedPost::class);
    }

    // ── Scopes ─────────────────────────────────────────────────────────

    public function scopeForFeed($query, User $user)
    {
        $followingIds = $user->following()->pluck('following_id');
        $followingIds->push($user->id);
        return $query->whereIn('user_id', $followingIds)->latest();
    }
}
