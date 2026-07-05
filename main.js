
// document.querySelector('#red').addEventListener("click" , () =>   {document.querySelector('#demo').style.color ="red"; })
// document.querySelector('#blue').onclick =  () => {document.querySelector('#demo').style.color ="blue"}; 
// document.querySelector('#yellow').addEventListener("click" , () =>   {document.querySelector('#demo').style.color ="yellow"; })


// =============================================================
// =============================================================
// =============================================================





document.querySelectorAll(".clickable").forEach( function (item){

  item.onclick = function(){

    var color = item.dataset.color;

    document.querySelector('#demo').style.color = color ;
  }

  // item.onclick = function(){

  //   var color = item.getAttribute('id');

  //   document.querySelector('#demo').style.color = color ;
  // }

  // item.onclick = function(){

  //   var color = item.getAttribute('data-color');

  //   document.querySelector('#demo').style.color = color ;
  // }

  // item.onclick = function(event){

  //   var color = event.target.id ;

  //   document.querySelector('#demo').style.color = color ;
  // }

} )