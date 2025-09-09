let swipeReview = document.getElementsByName('scrollReviews');

let revFlex = document.querySelectorAll('.revFlex');

let transMover = 0;

swipeReview[0].addEventListener('click',()=>{
    transMover==0?transMover=0:transMover-=100;
    swipeReview[1].style.visibility == 'hidden' ? swipeReview[1].style.visibility ='visible': false;
    revFlex.forEach((item)=>{
        item.style.transform = `translateX(-${transMover}%)`
    })
})

swipeReview[1].addEventListener('click',()=>{
    if(revFlex.length*100-100 == transMover){
        return false
    }
    transMover+=100;
    revFlex.forEach((item)=>{
        item.style.transform = `translateX(-${transMover}%)`
    })
    console.log(revFlex.length*100)
    console.log(transMover)
    revFlex.length*100-100 == transMover?swipeReview[1].style.visibility = 'hidden':swipeReview[1].style.visibility = 'visible';
})



$('.treCoLi').each((id,item)=>{
    $(item).click(()=>{

        $('.treCoLi').each((id, item)=>{
            $(item).removeClass('treChosen');
        })

        $(item).addClass('treChosen');  


        $('.treCo_unit').each((id2,item2)=>{
            $(item2).show()

            // console.log($('.treCo_unit_absolute')[id2].innerText)
            // console.log($(item).text())


            if($('.treCo_unit_absolute')[id2].innerText != $(item).text().trim()){
                $(item2).hide()
            }

            else if ($('.treCo_unit_absolute')[id2].innerText == $(item).text().trim()){
                $(item2).show()
            }
        })

        if($(item).text() == 'Все курсы'){
            $('.treCo_unit').each((id2,item3)=>{
                $(item3).show()
            })
        }
    })   
})

//treCo_unit_absolute