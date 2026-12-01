<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaAsset extends Model
{
    protected $fillable = [
        'title',
        'type',
        'source_type',
        'file_path',
        'url',
        'mime_type',
        'file_size',
        'alt_text',
    ];

    protected $casts = [
        'file_size' => 'integer',
    ];
}
