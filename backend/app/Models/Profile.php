<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'user_id', 'avatar', 'cover', 'bio',
        'location', 'website', 'favorite_car',
        'is_verified', 'level',
    ];

    protected function casts(): array
    {
        return ['is_verified' => 'boolean'];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
