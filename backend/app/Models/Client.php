<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    // 👇 Add this line
    protected $table = 'client';

    protected $fillable = [
        'firstname',
        'lastname',
        'email',
        'password',
    ];
}
