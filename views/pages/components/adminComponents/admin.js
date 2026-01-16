let skillCounter = 1;


    $('#addSkill').click(()=>{
        skillCounter++
       $(`<div>
            <input class="skillInput" placeholder="Навык ${skillCounter}" type="text" name="skill${skillCounter}" id="skill${skillCounter}" name="whatULearn${skillCounter}" required>
        </div>`).insertBefore('#addSkill')// $(this).append('<div>123</div>')
    })

    $('#removeSkill').click(()=>{
        if(skillCounter>1){
            $('#skill' + skillCounter).remove()
            skillCounter--
        }
    })

    // $('#addSkill').click();


    let reqCounter = 1;

    $('#addReq').click(()=>{
        reqCounter++
       $(`<div>
            <input class="startInput" placeholder="Требование ${reqCounter}" type="text" name="requirement${reqCounter}" id="requirement${reqCounter}" name = "needForStart${reqCounter}" required>
        </div>`).insertBefore('#addReq')// $(this).append('<div>123</div>')
    })

    $('#removeReq').click(()=>{
        if(reqCounter>1){
            $('#requirement' + reqCounter).remove()
            reqCounter--
        }
    })


    let moduleCounter = 0;
    let lessonCounter = 0;


    $('#addModule').click((event)=>{
        if($('#moduleName').val().length === 0){
            alert('Заполните название модуля')
            return false
        }

        $('#moduleTitle1').text($('#moduleName').val()) 

        moduleCounter+=1

        addModule(moduleCounter)
                    
                    $(`#addLesson${moduleCounter}`).click((event)=>{
                        let unicNum = event.target.id.match(/\d+/g).join(''); 
                        $(`<div class="flexModule" id="mod_${unicNum}:lid_${lessonCounter+=1}_flex">
                            <div>
                                <div class="flexModuleTitle">
                                    Название занятия
                                </div>
                                <input placeholder="Введение" type="text" required="" name="mod_${unicNum}:lid_${lessonCounter}">
                            </div>

                            <div> 
                                <div class="flexModuleTitle">Продолжительность занятия</div>
                                <input type="number" placeholder="1.30" name="mod_${unicNum}:lid_${lessonCounter}_dur">
                            </div>
                        </div>`).insertBefore(`#addLesson${unicNum}`)
    })              

        $(`#removeModule${moduleCounter}`).click((event)=>{
            $(`#module${event.target.id.match(/\d+/g).join('')}`).remove()
        })

        $(`#removeLesson${moduleCounter}`).click((event)=>{ 

            if($(`#removeLesson${moduleCounter}`).prev().prev().hasClass('flexModule')){
                $(`#removeLesson${moduleCounter}`).prev().prev().remove()
            }
        })

        $('#moduleName').val('');

    })


    function addModule(moduleCounter){
       $(`<div class="posBlock moduleBlock" id="module${moduleCounter}">
                        <div class="moduleName">
                            ${$('#moduleName').val()}
                        </div>
                        <div class="flexModule" id="mod_${moduleCounter}:lid_${lessonCounter+=1}_flex"}">
                            <div>
                                <div class="flexModuleTitle">
                                    Название занятия
                                </div>
                                <input placeholder="Введение" name="mod_${moduleCounter}:lid_${lessonCounter}" type="text" required="">
                            </div>

                            <div> 
                                <div class="flexModuleTitle">Продолжительность занятия</div>
                                <input type="number" placeholder="1.30" name="mod_${moduleCounter}:lid_${lessonCounter}_dur" required="">
                            </div>
                        </div>
                        <div class="addModule addSkill" id="addLesson${moduleCounter}">
                            Добавить занятие
                        </div>
                        <div class="addModule addSkill removeSkill" id="removeLesson${moduleCounter}">
                            Удалить занятие
                        </div>
                        <div class="addModule addSkill removeModule" id="removeModule${moduleCounter}">
                            Удалить модуль
                        </div>
                    </div>`).insertBefore('.hiddenBlock')
    }

function transliterate(word){
    var answer = ""
      , a = {};
   a["Ё"]="YO";a["Й"]="I";a["Ц"]="TS";a["У"]="U";a["К"]="K";a["Е"]="E";a["Н"]="N";a["Г"]="G";a["Ш"]="SH";a["Щ"]="SCH";a["З"]="Z";a["Х"]="H";a["Ъ"]="";
   a["ё"]="yo";a["й"]="i";a["ц"]="ts";a["у"]="u";a["к"]="k";a["е"]="e";a["н"]="n";a["г"]="g";a["ш"]="sh";a["щ"]="sch";a["з"]="z";a["х"]="h";a["ъ"]="";
   a["Ф"]="F";a["Ы"]="I";a["В"]="V";a["А"]="A";a["П"]="P";a["Р"]="R";a["О"]="O";a["Л"]="L";a["Д"]="D";a["Ж"]="ZH";a["Э"]="E";
   a["ф"]="f";a["ы"]="i";a["в"]="v";a["а"]="a";a["п"]="p";a["р"]="r";a["о"]="o";a["л"]="l";a["д"]="d";a["ж"]="zh";a["э"]="e";
   a["Я"]="Ya";a["Ч"]="CH";a["С"]="S";a["М"]="M";a["И"]="I";a["Т"]="T";a["Ь"]="";a["Б"]="B";a["Ю"]="YU";
   a["я"]="ya";a["ч"]="ch";a["с"]="s";a["м"]="m";a["и"]="i";a["т"]="t";a["ь"]="";a["б"]="b";a["ю"]="yu";
   for (i in word){
     if (word.hasOwnProperty(i)) {
       if (a[word[i]] === undefined){
         answer += word[i];
       } else {
         answer += a[word[i]];
       }
     }
   }
   return answer;
  }

$('#sendingButton').click((event)=>{
    event.preventDefault();

    $('#uploadFiles').click();
    
    let data = {

        whatULearn: {
            skills: []
        },

        needForStart:{
            skills: []
        },

        modulesInfo: {

        },
        engTopic: ''
    }


    

    $('#CRUDWithCoursesForm').find($('.mainData')).each((id,element) => {
                data[element.name] = element.value       
    });

    $('.textareaDisc1').each((id,element)=>{
        data[element.name] = element.value
    })

    $('.skillInput').each((id,element)=>{
        data.whatULearn.skills[id] = element.value
    })

    $('.startInput').each((id,element)=>{
        data.needForStart.skills[id]  = element.value
    })

    $('.moduleName').each((id)=>{
        data.modulesInfo[id+1] = []
        let inputs = $('.moduleBlock')[id].getElementsByTagName('input')
            for(let i =0; i<inputs.length; i++){
                data.modulesInfo[id+1].push(inputs[i].value)
            }


        })

    data.engTopic = transliterate(data.preTitle.toLocaleLowerCase().replace(/\s+/g,'_').trim())
 

    console.log(data)

    // const formData = new FormData();
    // formData.append('file', $('#image')[0].files);
    
    setTimeout(()=>{
        fetch('/submitTrending',{
                method: 'POST',
                enctype:"multipart/form-data", 
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            })
    },4000)
})

//moduleWrapper
    

//MENU
$('.selectAction').click((elem)=>{
    $('.selectAction').each((id,innerElem)=>{
        $(innerElem).removeClass('selected')
        $(`.${innerElem.id}`).hide()
    })
    $(elem.target).addClass('selected')
    $(`.${elem.target.id}`).show()
})


let date = new Date();
let day = ("0" + date.getDate()).slice(-2);
let month = ("0" + (date.getMonth() + 1)).slice(-2);
let today = date.getFullYear() + "-" + (month) + "-" + (day);

$('#newDate').val(today);


// $('#newDate').click((elem)=>{
//     console.log($('#newDate').val())
// })