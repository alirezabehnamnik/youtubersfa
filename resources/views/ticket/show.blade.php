@extends('layouts.app')

@section('pageTitle', 'مشاهده تیکت')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row">
    <div class="col-12">
      <h5>موضوع: {{$data->title}} </h5>
      <hr>
      <div class="card ticket-box">
        <div class="ticket-header">
          <span class="ticket-name bg-primary"> <i class="fas fa-user" aria-hidden="true"></i> کاربر {{Auth::user()->username}} </span>
          <span style="float:left;direction: ltr"> {{jdate($data->created_at)->format('Y/m/d H:m:s')}} </span>
        </div>
        <div class="card-body">
          <h5 class="card-title">  </h5>
          <p class="card-text">
            {{$data->question}}
          </p>
        </div>
      </div>
    </div>
  </div>

  <div id="accordion">
    <div class="card ticket-box">
      <div class="ticket-header" id="headingOne">
        <h5 class="mb-0" data-toggle="collapse" data-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style="cursor: pointer;">
          <span class="btn btn-link">
              <i class="fas fa-pencil-alt" aria-hidden="true"></i> پاسخ به تیکت
          </span>
        </h5>
      </div>

      <div id="collapseOne" class="collapse hide" aria-labelledby="headingOne" data-parent="#accordion">
        <div class="card-body">
          Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
        </div>
      </div>
    </div>
  </div>

</div>
@endsection
