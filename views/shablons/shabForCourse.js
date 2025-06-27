// let shabPage = `
// <% const DATA = {RECIEVEDDATA} %>
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
//     Вот она инфа епта
//     <%- DATA.preTitle %>
// </body>
// </html>
// `

function shabPage(body){
    return (
        `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${body.title}</title>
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
                    <%- include('components/header.ejs')%>
                    
                    <div class="maxWidth2">
                        <div class="path">
                            <a href="/">Home</a> <img src="images/Arrow_right.svg" alt="">
                            Programming Courses <img src="images/Arrow_right.svg" alt="">
                            <span class="grAreaWhiteSpan">How to become an Expert Web Developer</span>
                        </div>
                    </div>
                    
                    <div class="maxWidth3">
                            <h1 class="courseH1">
                                How to become an Expert Web Developer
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
                                    <!-- <span>${body.starCount}</span> -->
                                </span>
        
                                <span class="grReviews">
                                    (1023 Reviews)
                                    <!-- <span>${body.feedbackCount}</span> -->
                                </span>
        
                                <span class="grStudentsCount">
                                    20327 Student
                                </span>
                            </div>
        
                            <div class="grMentor">
                                <img src="https://avatars.mds.yandex.net/i?id=76c8efab7d6adb48b33d5aefb7bf0c23_l-4907652-images-thumbs&n=13" alt="">
                                <span>Pak Arif Satria Kecek ulalala</span>
                            </div>
        
                            <div class="grButtons">
                                <button class="grButton1"><span>Add To Wishlist</span> <img src="images/plus.svg" alt=""></button>
                                <button class="grButton2"><span>Share</span> <img src="images/share.svg" alt=""></button> 
                            </div>
                    </div>
                </section>
        
                <section class="courseInfo maxWidth3">
                    <div class="courseInfoFlex">
                        <div class="courseMainInfo">
        
                            <div class="whatYouLearn">
                                <h2 class="courseH2 courseMt">
                                    What you’ll learn from this course
                                </h2>
        
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non id proin elit placerat. Lectus morbi amet et aliquam magna mauris. Proin pulvinar fringilla nunc, tristique urna, massa, tincidunt. 
                                </p>
        
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non id proin elit placerat. Lectus morbi amet et aliquam magna mauris. Proin pulvinar fringilla nunc, tristique urna, massa, tincidunt. 
                                </p>
        
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non id proin elit placerat
                                </p>
                            </div>
        
                            <div class="objectivesFeatures">
                                <h2 class="courseH2">
                                    Objectives Features
                                </h2>
        
                                <div class="objectivesFlex">
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>Build fully websites and web apps for your startup or business.</span>
                                    </div>
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>Craft a portfolio of websites to apply for junior developer jobs.</span>
                                    </div>
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>Build fully websites and web apps for your startup or business.</span>
                                    </div>
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>Craft a portfolio of websites to apply for junior developer jobs.</span>
                                    </div>
                                </div>
                            </div>
        
                            <div class="crsMnInfoReq">
                                <h2 class="courseH2">
                                    Requirement
                                </h2>
        
                                <div class="objectivesFlex requirements">
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>No programming experience needed - I'll teach you everything you need to know</span>
                                    </div>
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>A Mac or PC computer with access to the internet</span>
                                    </div>
                                    <div class="objFlexUnit">
                                        <img src="images/galka.svg" alt="">
                                        <span>No previous coding experience is needed</span>
                                    </div>
                                </div>
                            </div>
        
        
                            <div class="moduleCourses">
                                <div class="flexCourseTitle">
                                    <h2 class="moduleH2">
                                        Module Courses
                                    </h2>
                                    <div class="moduleInfo">
                                        24 Modules - 124 Lectures - 24 h 12m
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
                                    $ More Modules
                                </button>
                                
                            </div>
        
                            <div class="mentor">
                                <h2 class="courseH2">
                                    Mentor
                                </h2>
        
                                <div class="mentorFlex">
                                    <div class="mentorPhoto">
                                        <img src="https://avatars.mds.yandex.net/i?id=c22a6b614f3455e6e62336f9b6c2a036_l-11777771-images-thumbs&n=13" alt="">
                                    </div>
        
                                    <div class="mentorDiscription">
                                        <h2 class="mentDiscripH2">Arif kecek</h2>
                                        <p class="seniorP">
                                            Senior developer expert instructor
                                        </p>
                                        <div class="grAreaRating grAreaRatingMod">
                                            <span class="stars">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                                <img src="images/star.svg" alt="">
                                            </span>
                                            <span class="grRating" style="color: #1C3554;">
                                                4,7/5
                                                <!-- <span>${body.starCount}</span> -->
                                            </span>
                    
                                            <span class="grReviews" style="color: #808080;">
                                                (1023 Reviews)
                                                <!-- <span>${body.feedbackCount}</span> -->
                                            </span>
                                        </div>
                                        <p class="mentorP">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis.
                                        </p>
                                        <div class="mentorStat">
                                            <div>
                                                <div class="blueCircle">
        
                                                </div>
                                                <span class="mentorStatInfo">12 Courses</span>
                                            </div>
        
                                            <div>
                                                <div class="blueCircle">
        
                                                </div>
                                                <span class="mentorStatInfo">2583 Student</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="feedBack">
                                <h2 class="courseH2">
                                    Feedback
                                </h2>
                            </div>
        
                            <div class="feedBack">
                                <h2 class="courseH2">
                                    Reviews
                                </h2>
                            </div>
        
                            <div class="moreCourses">
                                <h2 class="courseH2">
                                    More Courses From Имя
                                </h2>
                                <%- include('components/cardsSection.ejs')%>
                            </div>
                            
                        </div>  
        
                        <div class="courseBue">
                            <div class="cBueIntro">
                                <video src="" controls></video>
                            </div>
                            <div class="courseBuePadd">
                                <h2>
                                    $32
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
                                    Add To Cart
                                </button>
        
                                <button class="showMoreModules buyNow">
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
                
               <!-- <h1 style="text-align: center;">${body.title}</h1>
               <h2>${body.preTitle}</h2> 
               <b>${body.team}</b>
               <span>${body.starCount}</span>
               <span>${body.feedbackCount}</span>
               <span>${body.price}</span> -->
        
               <%- include('components/footer.ejs')%>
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