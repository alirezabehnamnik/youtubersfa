require('./bootstrap');
require('./jquery.jscroll.min');

window.Vue = require('vue');

Vue.component('example-component', require('./components/ExampleComponent.vue').default);

const app = new Vue({
    el: '#app',
});

$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

$('ul.pagination').hide();
  $(function() {
      $('.scrolling-pagination').jscroll({
        autoTrigger: true,
        padding: 0,
        nextSelector: '.pagination li.active + li a',
        contentSelector: 'div.scrolling-pagination',
        callback: function() {
            $('ul.pagination').remove();
          }
    });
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

  $(".collapse-sidenav").click(function(){
    $(".sidebar").toggleClass("showSideNav");
  });
});
