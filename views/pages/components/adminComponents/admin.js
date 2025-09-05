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

        }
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
 

    // const formData = new FormData();
    // formData.append('file', $('#image')[0].files);
    
    setTimeout(()=>{
        fetch('/submitTrending',{
                method: 'POST',
                enctype:"multipart/form-data", 
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(data)
                // body: JSON.stringify(formData)
            })
    },4000)
    

   
})

//moduleWrapper
    
