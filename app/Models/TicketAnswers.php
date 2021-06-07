<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Models\Ticket;

class TicketAnswers extends Model
{
  protected $table = 'ticket_answers';

    /**
   * The attributes that are mass assignable.
   *
   * @var array
   */
  protected $fillable = [
    'user_id', 'admin_id', 'ticket_id', 'message', 'attachments'
  ];

  protected $casts = [
      'attachments' => 'array',
  ];

  public function Ticket()
  {
      return $this->hasOne(Ticket::class, 'id', 'ticket_id');
  }
}
