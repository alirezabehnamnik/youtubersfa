@if ($v->status == 1)
  <span class="ticket-status pending"> درانتظار پاسخ </span>
@elseif ($v->status == 2)
  <span class="ticket-status admin-answer"> پاسخ پشتیبانی </span>
@elseif ($v->status == 3)
  <span class="ticket-status user-answer"> پاسخ کاربر </span>
@elseif ($v->status == 4)
  <span class="ticket-status ended"> پایان یافته </span>
@elseif ($v->status == 5)
  <span class="ticket-status closed "> بسته شده </span>
@endif
