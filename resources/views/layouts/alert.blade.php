@if(session()->has('message'))
  <div class="col-md-12">
    <div class="alert alert-success">
        <i class="far fa-check-circle" aria-hidden="true"></i> {{ session()->get('message') }}
    </div>
  </div>
  <br>
@endif
@if(session()->has('error'))
  <div class="col-md-12">
    <div class="alert alert-danger">
        <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {{ session()->get('error') }}
    </div>
  </div>
  <br>
@endif
@if(session()->has('warning'))
  <div class="col-md-12">
    <div class="alert alert-warning">
        <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {!! session()->get('warning') !!}
    </div>
  </div>
  <br>
@endif
@if(session()->has('info'))
  <div class="col-md-12">
    <div class="alert alert-info">
        <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {!! session()->get('info') !!}
    </div>
  </div>
  <br>
@endif
