@extends('layouts.app')

@section('pageTitle', 'دسته بندی ها')

@section('content')
<div class="container">
  <div class="row scrolling-pagination">
      @if($data->total())
        @foreach ($data as $v)
          @include('pages.main.card')
        @endforeach
      @else
        <div class="nft"> <span> نتیجه ای برای نمایش وجود ندارد! </span> </div>
      @endif
    {{ $data->links() }}
  </div>
</div>
@endsection
