
function shabPage(body){   
    return (
       `
       <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title><%= course[0].preTitle %></title>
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

          <script src="https://yastatic.net/share2/share.js"></script>
           
        </head>
        
        <body>
                <section class="greyArea">
                    

                <div class="courseBG" style="background-image: url('clientFiles/course_<%= course[0].id%>/promoImage.jpg')">
                    <%- include('../components/header.ejs')%>
                    <div class="maxWidth2">
                        <div class="path">
                            <a href="/">Домашняя</a> <img src="images/Arrow_right.svg" alt="">
                            <a href="/topics/<%= course[0].engTopic %>"><%= course[0].preTitle %></a> <img src="images/Arrow_right.svg" alt="">
                            <span class="grAreaWhiteSpan">${body.title}</span>
                        </div>
                    </div>
                    
                    <div class="maxWidth3">
                            <h1 class="courseH1">
                            ${body.title}
                            </h1>

                            <p class="profDescribe">${body.profDescribe}</p>
        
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
                                <!-- <img src=<%= course[0].authorPhoto%> alt="Изображение не найдено"> -->
                                <!-- <img src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_authorImage.jpg" alt=""> -->
                                <!-- <img src="clientFiles/course_<%= course[0].id%>/authorImage.jpg" alt=""> -->
                                <img src="clientFiles/course_<%= course[0].id%>/authorImage.jpg" 
                                        onerror="this.onerror=null; this.src='clientFiles/course_<%= course[0].id%>/authorImage.png'" alt="No image">
                                <span>${body.author}</span>
                            </div>
        
                            <div class="grButtons">
                                <button class="grButton1"><span>В желаемое</span> <img src="images/plus.svg" alt=""></button>
                                <!-- <button class="grButton2"><span>Поделиться</span> <img src="images/share.svg" alt=""></button>  -->
                                <div class="ya-share2" data-curtain data-size="l" data-shape="round" data-services="vkontakte,telegram,whatsapp"></div>
                            </div>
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
                                    
                                    <!-- <%= course[0].id%> -->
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
                                        Продолжительность курса <%= course[0].courseDuration%> часа(ов)
                                    </div>
                                </div>

                                <% a = JSON.parse(course[0].modulesInfo); let modulesCount = 0; let lessonsCount = 0 %>

                                <div class="moduleStages">

                                    <% for(let key in a){ modulesCount++ %>
                                    <div class="moStUnit">

                                        <div class="moStUnMainBar">
                                            
                                            <div class="moStUnTopic">
                                                Модуль <%=  key %> 
                                            </div>
        
                                            <div class="moStUnArrow">
                                                <img src="images/chevron-bottom.svg" class="chevron" alt="">
                                            </div>
                                        </div>                                       
                                        
                                        <div class="moStUnMainStages">

                                            <% for(let i=0; i < a[key].length; i+=2){ lessonsCount++ %>

                                            <div class="moStUnMainStageUnit">
                                                <div class="moStUnMainStageName">
                                                    <img src="images/Document.svg" alt="">
                                                    <span><%= a[key][i] %></span>
                                                </div>
        
                                                <div class="moStUnMainStageTime">
                                                    <%= a[key][i+1] %>
                                                </div>
                                            </div>

                                            <% } %>
        
                                        </div>

                                        
                                    </div>
                                    <%} %>  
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
                                        <!-- <img src=<%= course[0].authorPhoto%> alt="Изображение не найдено"> -->

                                        <!-- <img src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_authorImage.jpg" 
                                        onerror="this.onerror=null; this.src='clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_authorImage.png'" alt="No image"> -->

                                        <img src="clientFiles/course_<%= course[0].id%>/authorImage.jpg" 
                                        onerror="this.onerror=null; this.src='clientFiles/course_<%= course[0].id%>/authorImage.png'" alt="No image">

                                        <!-- <img src="clientFiles/course_<%= course[0].id%>/authorImage.jpg" alt=""> -->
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

                                <!-- <video src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_promoVideo.mp4" style="max-width: 100%;"  controls>
                                    <source src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_promoVideo.AVI" type="video/AVI">
                                    <source src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_promoVideo.MKV" type="video/MKV">
                                    <source src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_promoVideo.webm" type="video/webm">
                                    <source src="clientFiles/course_<%= course[0].id%>/course_<%= course[0].id%>_promoVideo.mp4" type="video/mp4">
                                </video> -->

                                <video src="clientFiles/course_<%= course[0].id%>/promoVideo.mp4" style="max-width: 100%;"  controls>
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.AVI" type="video/AVI">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.MKV" type="video/MKV">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.webm" type="video/webm">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.mp4" type="video/mp4">
                                </video>
                            </div>
        
                            <!-- <div class="feedBack">
                                <h2 class="courseH2">
                                    Отзывы
                                </h2>
                            </div> -->
        
                            <div class="moreCourses">
                                <h2 class="courseH2">
                                    Все курсы от «<%= course[0].author %>»
                                </h2>
                                
                                <% /* %>
                                    <%- include('../components/cardsSection.ejs')%>
                                <% */ %>
                            </div>
                            
                        </div>  
        
                        <div class="courseBue">
                            <div class="cBueIntro">
                                <video src="clientFiles/course_<%= course[0].id%>/promoVideo.mp4" style="max-width: 100%;"  controls>
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.AVI" type="video/AVI">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.MKV" type="video/MKV">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.webm" type="video/webm">
                                    <source src="clientFiles/course_<%= course[0].id%>/promoVideo.mp4" type="video/mp4">
                                </video>
                                <!-- <iframe
                                    width="100%"
                                    height="100%"
                                    src="https://rutube.ru/play/embed/7bb7ea68b8d3bab80670250e49fe4a9c"
                                    frameBorder="0"
                                    allow="clipboard-write; autoplay"
                                    allowFullScreen
                                ></iframe> -->
                            </div>
                            <div class="courseBuePadd">
                                <h2>
                                    <%= course[0].coursePrice %> руб.
                                </h2>
        
                                <div class="materialsInfoTitle">
                                    <div class="matGeneralInfo">
                                        Онлайн <br> обучение
                                    </div>
        
                                    <div class="matDiscount">
                                        <div><%= course[0].preTitle %></div>
                                    </div>
                                </div>
        
                                <div class="materialsInfo">
                                    <div class="materialsInfoUnit">
                                        <div class="roundBlue"><img src="images/check.svg" alt=""></div>
                                        <span> Модулей: <%= modulesCount %></span>
                                    </div>
                                    <div class="materialsInfoUnit">
                                        <div class="roundBlue"><img src="images/check.svg" alt=""></div>
                                        <span> Занятий: <%= lessonsCount %></span>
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

            $('#authorPhoto').src = body.authorPhoto
            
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