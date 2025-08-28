
function shabPage(body){   
    return (
       `
       <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Курс</title>
            <!-- <link rel="stylesheet" href="/css/header.css"> -->
            <link rel="stylesheet" href="/css/public.css">
            <link rel="stylesheet" href="/css/footer.css">
            <link rel="stylesheet" href="/css/cardsSection.css">
            <link rel="stylesheet" href="/css/coursePageCSS/header.css">
            <link rel="stylesheet" href="/css/coursePageCSS/course.css">
            <link rel="stylesheet" href="/css/media.css">
            <script
          src="https://code.jquery.com/jquery-3.7.1.min.js"
          integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo="
          crossorigin="anonymous"></script>
           
        </head>
        
        <body>
                <section class="greyArea">
                    <%- include('../components/header.ejs')%>

                    <div class="maxWidth2">
                        <div class="path">
                            <a href="/">Домашняя</a> <img src="images/Arrow_right.svg" alt="">
                            Программирование <img src="images/Arrow_right.svg" alt="">
                            <span class="grAreaWhiteSpan">${body.title}</span>
                        </div>
                    </div>
                    
                    <div class="maxWidth3">
                            <h1 class="courseH1">
                            ${body.title}
                            </h1>
        
                            <div class="grAreaRating">
                                <span class="stars">
                                    <img src="images/star.svg" alt="">
                                    <img src="images/star.svg" alt="">
                                    <img src="images/star.svg" alt="">
                                    <img src="images/star.svg" alt="">
                                    <img src="images/star.svg" alt="">
                                </span>
                                <span class="grRating">
                                    4,7/5
                                    <!-- <span>undefined</span> -->
                                </span>
        
                                <span class="grReviews">
                                    (1023 Обзоров)
                                    <!-- <span>undefined</span> -->
                                </span>
        
                                <span class="grStudentsCount">
                                    20327 Студентов
                                </span>
                            </div>
        
                            <div class="grMentor">
                                <img src="https://avatars.mds.yandex.net/i?id=76c8efab7d6adb48b33d5aefb7bf0c23_l-4907652-images-thumbs&n=13" alt="">
                                <span>${body.author}</span>
                            </div>
        
                            <div class="grButtons">
                                <button class="grButton1"><span>В желаемое</span> <img src="images/plus.svg" alt=""></button>
                                <button class="grButton2"><span>Поделиться</span> <img src="images/share.svg" alt=""></button> 
                            </div>
                    </div>
                </section>
        
                <section class="courseInfo maxWidth3">
                    <div class="courseInfoFlex">
                        <div class="courseMainInfo">
        
                            <div class="whatYouLearn">
                                <h2 class="courseH2 courseMt">
                                    Описание курса
                                </h2>
        
                                <p>
                                    ${body.courseDisc}
                                </p>
                            </div>
        
                            <div class="objectivesFeatures">
                                <h2 class="courseH2">
                                    Какие навыки вы получите
                                </h2>
                                
                                <div class="objectivesFlex">                               
                                    
                                    
                                    <% let a = JSON.parse(course[0].whatULearn);%>
                                                               
                                    <% for(let i = 0; i< a.skills.length; i++){ %>
                                        <div class="objFlexUnit">
                                            <img src="images/galka.svg" alt="">
                                            <span><%= JSON.stringify(a.skills[i]).replace(/"/g, '') %></span>
                                        </div> 
                                    <%} %>                           
                                </div>
                            </div>
        
                            <div class="crsMnInfoReq">
                                <h2 class="courseH2">
                                    Что нужно для начала обучения
                                </h2>
 
                                
                                <div class="objectivesFlex requirements">
                                    <% a = JSON.parse(course[0].needForStart);%>
                                                               
                                    <% for(let i = 0; i< a.skills.length; i++){ %>
                                        <div class="objFlexUnit">
                                            <img src="images/galka.svg" alt="">
                                            <span><%= JSON.stringify(a.skills[i]).replace(/"/g, '') %></span>
                                        </div> 
                                    <%} %>  
                                </div>
                            </div>
        
        
                            <div class="moduleCourses">
                                <div class="flexCourseTitle">
                                    <h2 class="moduleH2">
                                        Модули курса 
                                    </h2>
                                    <div class="moduleInfo">
                                        Продолжительность курса <%= course[0].courseDuration%> часов
                                    </div>
                                </div>
    
                                <div class="moduleStages">
                                    <div class="moStUnit">
                                        <div class="moStUnMainBar">
                                            <div class="moStUnTopic">
                                                Introducing to Web Development
                                            </div>
        
                                            <div class="moStUnArrow">
                                                <img src="images/chevron-bottom.svg" class="chevron" alt="">
                                            </div>
                                        </div> 
                                        
                                        <div class="moStUnMainStages">
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/play_circle_filled.svg" alt="">
                                                    <span>Welcome!</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
        
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/Document.svg" alt="">
                                                    <span>Syllabus download</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
        
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/Document.svg" alt="">
                                                    <span>Courses resources</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="moStUnit">
                                        <div class="moStUnMainBar">
                                            <div class="moStUnTopic">
                                                How the Internet works
                                            </div>
        
                                            <div class="moStUnArrow">
                                                <div>
                                                    <img src="images/chevron-bottom.svg" class="chevron" alt="">
                                                </div>
                                            </div>
                                        </div> 
                                        
                                        <div class="moStUnMainStages">
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/play_circle_filled.svg" alt="">
                                                    <span>Welcome Again!</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
        
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/Document.svg" alt="">
                                                    <span>Syllabus download</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
        
                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/Document.svg" alt="">
                                                    <span>Courses resources</span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    01:24
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
        
                                <button class="showMoreModules">
                                    Больше модулей
                                </button>
                                
                            </div>
        
                            <div class="mentor">
                                <h2 class="courseH2">
                                    Ментор
                                </h2>
        
                                <div class="mentorFlex">
                                    <div class="mentorPhoto">
                                        <img src="https://avatars.mds.yandex.net/i?id=c22a6b614f3455e6e62336f9b6c2a036_l-11777771-images-thumbs&n=13" alt="">
                                    </div>
        
                                    <div class="mentorDiscription">
                                        <h2 class="mentDiscripH2"><%= course[0].author %></h2>
                                        <p class="seniorP">
                                            <%= course[0].authorSpec %>
                                        </p>
                                        <div class="grAreaRating grAreaRatingMod">
                                            <span class="stars">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                            </span>
                                            <!-- <span class="grRating" style="color: #1C3554;">
                                                4,7/5
                                            </span>
                    
                                            <span class="grReviews" style="color: #808080;">
                                                (1023 Reviews)
                                            </span> -->
                                        </div>
                                        <p class="mentorP">
                                            <%= course[0].authorDisc %>
                                        </p>
                                        <!-- <div class="mentorStat">
                                            <div>
                                                <div class="blueCircle">
        
                                                </div>
                                                <span class="mentorStatInfo">12 Courses</span>
                                            </div>
        
                                            <div>
                                                <div class="blueCircle">
        
                                                </div>
                                                <span class="mentorStatInfo">2583 Student</span>
                                            </div> -->
                                        </div>
                                    </div>
                            </div>
                            
                            <div class="feedBack">
                                <h2 class="courseH2">
                                    Бесплатный вводный урок
                                </h2>
                            </div>
        
                            <div class="feedBack">
                                <h2 class="courseH2">
                                    Отзывы
                                </h2>
                            </div>
        
                            <div class="moreCourses">
                                <h2 class="courseH2">
                                    Больше курсов от <%= course[0].author %>
                                </h2>
                                
                                <% /* %>
                                    <%- include('../components/cardsSection.ejs')%>
                                <% */ %>
                            </div>
                            
                        </div>  
        
                        <div class="courseBue">
                            <div class="cBueIntro">
                                <video src="" controls></video>
                            </div>
                            <div class="courseBuePadd">
                                <h2>
                                    <%= course[0].coursePrice %> руб.
                                </h2>
        
                                <div class="materialsInfoTitle">
                                    <div class="matGeneralInfo">
                                        64 Document courses
                                    </div>
        
                                    <div class="matDiscount">
                                        <div>50% OFF</div>
                                    </div>
                                </div>
        
                                <div class="materialsInfo">
                                    <div class="materialsInfoUnit">
                                        <div class="roundBlue"><img src="images/check.svg" alt=""></div>
                                        <span>24 Modules</span>
                                    </div>
                                    <div class="materialsInfoUnit">
                                        <div class="roundBlue"><img src="images/check.svg" alt=""></div>
                                        <span>12 exercises</span>
                                    </div>
                                </div>
        
                                <button class="showMoreModules addToCart">
                                    Добавить в корзину
                                </button>
        
                                <button class="showMoreModules buyNow">
                                    Купить сейчас
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
                
               <!-- <h1 style="text-align: center;">1</h1>
               <h2>Zagolovok 1</h2> 
               <b>undefined</b>
               <span>undefined</span>
               <span>undefined</span>
               <span>undefined</span> -->
        
               <%- include('../components/footer.ejs')%>
        </body>
        
        <script>
        
        
            $('.chevron').eq(0).attr('src','images/chevron-top.svg')
        
            $('.moStUnit').each((index,item)=>{
                $('.moStUnMainStages').eq(index+1).toggle()
        
                $(item).click(()=>{
                   $('.moStUnMainStages').eq(index).toggle("slow")
                   $('.chevron').eq(index).attr('src') == 'images/chevron-bottom.svg'? 
                   $('.chevron').eq(index).attr('src','images/chevron-top.svg'): 
                   $('.chevron').eq(index).attr('src','images/chevron-bottom.svg')
                })
            })
            
            // images/chevron-top.svg
        
            // toggleClass('moStUnMainStagesToggle')
        
            // click(()=>{
            //     $('.moStUnMainStages').css({'height':'100%','visibility':'visible'})
            // })
        </script>
        </html>
        
       `
    )
}

module.exports = shabPage;