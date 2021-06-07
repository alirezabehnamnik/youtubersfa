<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Models\Departments;
use App\Models\User;
use App\Models\Admin;

class Tickets extends Model
{
    protected $table = 'tickets';

      /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
      'user_id', 'admin_id', 'department_id', 'title', 'question', 'attachments', 'status'
    ];

    protected $casts = [
        'attachments' => 'array',
    ];

    public function Department()
    {
        return $this->hasOne(Departments::class, 'id', 'department_id');
    }
    public function User()
    {
        return $this->hasOne(User::class, 'id', 'user_id');
    }
    public function Admin()
    {
      if ($this->admin_id) {
        return $this->hasOne(Admin::class, 'id', 'admin_id');
      } else {
        return $this->hasOne(Admin::class, 'id');
      }
    }
}
