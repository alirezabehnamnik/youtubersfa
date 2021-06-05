<table class="table table-hover table-responsive-md table-bordered table-dark">
  <thead>
    <tr>
      <th> عنوان </th>
      <th> دنبال کنندگان </th>
      <th> بازدید ها </th>
      <th> لینک </th>
      <th> پرطرفدار </th>
      <th> ویژه </th>
      <th> تاریخ ثبت </th>
      <th> عملیات </th>
    </tr>
  </thead>
  <tbody>
    @foreach ($data as $v)
      <tr>
        <td> <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="48px"> {{$v->title}} </td>
        <td>
          @if ($v->subs >= 1000 && $v->subs < 1000000)
            {{number_format($v->subs/1000,1)}}K
          @elseif ($v->subs >= 1000000)
            {{number_format($v->subs/1000000,1)}}M
          @elseif ($v->subs >= 1000000000)
            {{number_format($v->subs/1000000000,1)}}B
          @else
            {{$v->subs}}
          @endif
        </td>
        <td>
          @if ($v->views >= 10000 && $v->views < 1000000)
            {{number_format($v->views/10000,1)}}K
          @elseif ($v->views >= 1000000)
            {{number_format($v->views/1000000,1)}}M
          @elseif ($v->views >= 1000000000)
            {{number_format($v->views/1000000000,1)}}B
          @else
            {{$v->views}}
          @endif
        </td>
        <td> <a href="https://youtube.com/channel/{{$v->url}}" target="_blank"> مشاهده </a> </td>
        <td>
          @if ($v->is_top == 1)
            <i class="fas fa-check text-success" aria-hidden="true"></i>
          @else
            <i class="fas fa-times text-danger" aria-hidden="true"></i>
          @endif
        </td>
        <td>
          @if ($v->is_vip == 1)
            <i class="fas fa-check text-success" aria-hidden="true"></i>
          @else
            <i class="fas fa-times text-danger" aria-hidden="true"></i>
          @endif
        </td>
        <td> {{$v->created_at->toDateString()}} </td>
        <td class="text-center">
          @if ($v->is_top == 1)
            <a href="{{route('admin_yt_utop', ['id' => $v->id])}}" class="btn btn-md btn-warning"> <i class="fas fa-caret-down" aria-hidden="true"></i> </a>
          @else
            <a href="{{route('admin_yt_top', ['id' => $v->id])}}" class="btn btn-md btn-success"> <i class="fas fa-caret-up" aria-hidden="true"></i> </a>
          @endif
          @if ($v->is_vip == 1)
            <a href="{{route('admin_yt_uvip', ['id' => $v->id])}}" class="btn btn-md btn-warning"> <i class="far fa-star" aria-hidden="true"></i> </a>
          @else
            <a href="{{route('admin_yt_vip', ['id' => $v->id])}}" class="btn btn-md btn-success"> <i class="fas fa-star" aria-hidden="true"></i> </a>
          @endif

          @if ($v->enabled == 1)
            <a href="{{route('admin_yt_delete', ['id' => $v->id])}}" class="btn btn-md btn-danger"> <i class="fas fa-times" aria-hidden="true"></i> </a>
          @else
            <a href="{{route('admin_yt_active', ['id' => $v->id])}}" class="btn btn-md btn-info"> <i class="fas fa-check" aria-hidden="true"></i> </a>
          @endif
          <a href="{{route('admin_yt_counts', ['id' => $v->id])}}" class="btn btn-md btn-success"> <i class="fas fa-history" aria-hidden="true"></i> </a>
        </td>
      </tr>
    @endforeach
  </tbody>
</table>
{{$data->links()}}
