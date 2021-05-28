require('./bootstrap');
require('./jquery.jscroll.min');

window.Vue = require('vue');

Vue.component('example-component', require('./components/ExampleComponent.vue').default);

const app = new Vue({
    el: '#app',
});

$(function () {
  $('[data-toggle="tooltip"]').tooltip()
});

  $('#category_id').change(function(){
   var cid = $(this).val();
   if(cid){
     $.ajax({
        type:"get",
        url:"/cat/"+cid,
        success:function(res)
        {
             if(res)
             {
               $("#tags").empty();
                 $.each(res,function(key,value){
                     $("#tags").append('<option value="'+value.id+'">'+value.name+'</option>');
                 });
             }
        }

     });
   }
});



$(document).ready(function() {
  $('#category_id').select2({
    theme: 'bootstrap4',
    language: "fa",
  });
  $('#tags').select2({
    theme: 'bootstrap4',
    language: "fa",
    multiple: true,
  });

  $('.collapse-sidenav').click(function(e){
    e.stopPropagation();
    $(".sidebar").toggleClass("showSideNav");
  });

  $('.sidebar').click(function(e){
      e.stopPropagation();
  });

  $('body,html').click(function(e){
     $('.sidebar').removeClass('showSideNav');
  });



  // CKEditor
  ClassicEditor
  	.create( document.querySelector( '#editor' ), {
  		toolbar: ['bold', 'BulletedList', 'numberedList'],
      language: 'fa',
      height: '25em',
      // removePlugins: ['link', 'blockQuote', 'mediaEmbed', 'image' ],
  	} )
  	.then( editor => {
  		window.editor = editor;
  	} )
  	.catch( err => {
  		console.error( 'err' );
  	} );
});
