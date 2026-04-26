<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Car extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id', 'brand', 'model', 'year', 'km', 'price',
        'description', 'color', 'city', 'state', 'fuel',
        'transmission', 'photos', 'status', 'phone',
    ];

    protected function casts(): array
    {
        return [
            'photos' => 'array',
            'price' => 'decimal:2',
            'km' => 'integer',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class)->with('profile');
    }

    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}
