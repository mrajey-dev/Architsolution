<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSection extends Model
{
    protected $fillable = [
        'section_key',
        'title',
        'content',
    ];

    protected $casts = [
        'content' => 'array',
    ];
}
