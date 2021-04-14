/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

require('./bootstrap');
require('./jquery.jscroll.min');

window.Vue = require('vue');

/**
 * The following block of code may be used to automatically register your
 * Vue components. It will recursively scan this directory for the Vue
 * components and automatically register them with their "basename".
 *
 * Eg. ./components/ExampleComponent.vue -> <example-component></example-component>
 */

// const files = require.context('./', true, /\.vue$/i)
// files.keys().map(key => Vue.component(key.split('/').pop().split('.')[0], files(key).default))

Vue.component('example-component', require('./components/ExampleComponent.vue').default);

/**
 * Next, we will create a fresh Vue application instance and attach it to
 * the page. Then, you may begin adding components to this application
 * or customize the JavaScript scaffolding to fit your unique needs.
 */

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
});
