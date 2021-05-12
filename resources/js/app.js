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
        loadingHtml: '<svg version="1.1" id="L9" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"x="0px" y="0px" height="60" viewBox="0 0 100 100" enable-background="new 0 0 0 0" xml:space="preserve"><path fill="#000"d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50"><animateTransform attributeName="transform" attributeType="XML" type="rotate" dur="1s"from="0 50 50" to="360 50 50" repeatCount="indefinite" /></path></svg> درحال بارگذاری...',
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
