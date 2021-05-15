<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UploadLogs extends Model
{
  protected $table = 'upload_logs';

  protected $fillable = [
      'user_id', 'video_name'
  ];
}
