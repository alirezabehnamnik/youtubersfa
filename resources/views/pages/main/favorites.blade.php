<div class="row justify-content-right">
  @if(!$favorites->isEmpty())
    @foreach ($favorites as $v)
      @include('pages.main.card')
    @endforeach
  @else
    <div class="nft"> <span> شما کانال موردعلاقه ای ندارد! </span> </div>
  @endif
</div>
