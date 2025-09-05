const express = require('express')
const app = express()
const port = 3000
const db = require('./db/trend_courses')
const topicsData = require('./db/course_topics')
const path = require('path')
const fileUpload = require('express-fileupload');
const shablonCourse = require('./views/shablons/shabForCourse')
const fs = require('fs'); 
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: true}));
app.use(bodyParser.json());
app.set('view engine', 'ejs')
// app.use(express.static(__dirname + '/public'));
app.use(express.static(path.join(__dirname, '/public')))
app.use(fileUpload({}));


// __dirname = __dirname.replaceAll("\\",'/')


console.log(path.join(__dirname, 'public'))

app.get('/', async (req, res) => {
  const courses = await db.getCourses();
  res.format({
    html: ()=>{
      res.render('pages/Home.ejs',{
        courses:courses,
      })
    }
  })
})


app.post('/addCourseCategory', async (req, res) => {


  req.body.categoryImage =  '1';
  await topicsData.addTopic(req.body)

  const topics = await topicsData.getTopics();

  fs.mkdir(`public/topics/categories/topic_${topics[topics.length-1].id}`,
    (error) => { if (error) console.log(error); else console.log("Папка создана"); })

  
  req.files.categoryImage.mv(`public/topics/categories/topic_${topics[topics.length-1].id}/` + req.files.categoryImage.name);

  // console.log(req.body.categoryName)
  // console.log(req.body.categoryDescribe)
  // console.log(req.files.categoryImage)
})


  app.get('/topics/:artdesign', async (req, res) => {
    const courses = await db.getTopicCourses("Арт и дизайн");
    res.format({
      html: ()=>{
        res.render('pages/courses/topics/artAndDesign.ejs',{
          courses:courses,
          // dirname:__dirname + '/public/'
        })
      }
    })
  })


app.get('/admin', async (req,res)=>{
  const courses = await db.getCourses();
  res.format({
    html: ()=>{
      res.render('pages/Admin.ejs',{
        courses:courses
      })
    }
  })
})

app.post('/uploadFiles', async (req,res)=>{
  const courses = await db.getCourses();
  let courseId = 0;
  if(courses.length == 0){
    fs.mkdir(`public/course/clientFiles/course_1`,
    (error) => { if (error) console.log(error); else console.log("Папка создана"); })
    courseId = 1;
  }else{
    fs.mkdir(`public/course/clientFiles/course_${courses[courses.length-1].id+1}`,
    (error) => { if (error) console.log(error); else console.log("Папка создана"); })
    courseId = courses[courses.length - 1].id+1;
  }

  let promise = new Promise((resolve, reject) => {
    req.files.promoImage.mv(`public/course/clientFiles/course_${courseId}/` + req.files.promoImage.name);
    req.files.authorImage.mv(`public/course/clientFiles/course_${courseId}/` + req.files.authorImage.name)
    req.files.promoVideo.mv(`public/course/clientFiles/course_${courseId}/` + req.files.promoVideo.name)
    resolve('result')
  })

  promise.then(()=>{
    setTimeout(()=>{
      let fileTypes = Object.keys(req.files).join(',').split(',');
      let counterFileTypes = 0;
      for(let i in req.files) {
        fs.rename(`public/course/clientFiles/course_${courseId}/` + req.files[i].name,
        //`public/course/clientFiles/course_${courseId}/course_${courseId}_${fileTypes[counterFileTypes]}.${req.files[i].name.slice(-3)}`,
        `public/course/clientFiles/course_${courseId}/${fileTypes[counterFileTypes]}${req.files[i].name.substr(req.files[i].name.indexOf('.'))}`,
        (err) => {if (err) {console.error('Ошибка при переименовании файла:', err);return;}})
        counterFileTypes++
      }
  },1000)})
  res.end()
})


app.post('/submitTrending', async (req,res)=>{
  await db.addCourses(req.body);
  const course = await db.getOneCourseWithDisc(req.body.courseDisc);
  fs.readdir("public/course/clientFiles",function(err, list){
    fs.rename(`public/course/clientFiles/${list[list.length-1]}`,`public/course/clientFiles/course_${course[0].id}`,
      (err) => {if (err) {console.error('Ошибка при переименовании файла:', err);return;}})
  })
  let allData = shablonCourse(req.body)
  fs.writeFile(`./views/pages/courses/course_${course[0].id}.ejs`, allData, function (err) {  
    if (err) throw err;  
    console.log('File is created successfully.');  
  });  
  // res.redirect(`/course/${course[0].id}`)
  // res.reload()
})

app.get('/course/:id', async (req,res)=>{
  const course = await db.getOneCourseWithId(req.params.id);
  res.format({
    html: ()=>{
      res.render(`pages/courses/course_${req.params.id}.ejs`,{course:course})
      // res.render(`pages/Shab.ejs`,{courses:courses})
    }
  })
})

app.post('/deleteTrending', async (req,res)=>{

  await db.deleteCourse(req.body.deleteCourse);

  fs.unlink(`views/pages/courses/course_${req.body.deleteCourse}.ejs`,function(err){
    if(err) return console.log(err);
    console.log('file deleted successfully');
})

  fs.rm(`public/course/clientFiles/course_${req.body.deleteCourse}`, {recursive: true, force: true,}, function(err){
    if(err) return console.log(err);
    console.log('file deleted successfully');
})

  return res.redirect('/admin')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})