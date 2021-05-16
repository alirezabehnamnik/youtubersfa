@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <div class="col-sm-12 search-bar">
      <form class="form-inline" method="GET" action="{{ route('admin_yt_en_search')}}">
        <input class="search-field" name="search" type="text" placeholder="جستجو..." aria-label="جستجو" value="{{ request()->get('search') }}"/>
        @if (request()->get('search'))
          <div class="remove-search">
            <a href="{{route('admin_yt_en')}}">
              <i class="fas fa-times" aria-hidden="true"></i>
            </a>
          </div>
        @endif
      </form>
    </div>
    <hr>
    @include('admin/youtubers/table')
    
</div>
@endsection
