<table class="table table-hover table-responsive-md table-bordered table-dark">
  <thead>
    <tr>
      <th> آی پی </th>
      <th> تاریخ </th>
    </tr>
  </thead>
  <tbody>
    @foreach ($activities as $v)
      <tr>
        <td> {{$v->ip}} </td>
        <td> {{$v->created_at}} </td>
      </tr>
    @endforeach
  </tbody>
</table>
