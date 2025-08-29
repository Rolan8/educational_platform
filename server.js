const express = require('express')
const app = express()
const port = 3000
const db = require('./db/trend_courses')
const filter = require('./filter')
const fileUpload = require('express-fileupload');
const shablonCourse = require('./views/shablons/shabForCourse')
const fs = require('fs'); 
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: true}));
app.use(bodyParser.json());


app.set('view engine', 'ejs')

// app.use( express.static( "public" ) );

app.use(express.static(__dirname + '/public'));

app.use(fileUpload({}));

app.get('/', async (req, res) => {
  const courses = await db.getCourses();
  res.format({
    html: ()=>{
      res.render('pages/Home.ejs',{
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

app.post('/submitTrending', async (req,res)=>{
  // res.send(req.body)

  // console.log(req.body)

  // return false

  // console.log(req.body.imageData);

  // req.body = await filter.filterImage(req.files,req.body)

  // console.log(req.body.image)
  
  // req.body.image = "clientImages/" + req.body.image

  // req.body.image.mv("public/" + req.body.image)



  await db.addCourses(req.body);

  console.log(typeof req.body)
  console.log(req.body)
 
  
  const course = await db.getOneCourseWithDisc(req.body.courseDisc);
  // const courseWithInfo = shablonCourse.replace('{RECIEVEDDATA}',JSON.stringify(req.body))

  let allData = shablonCourse(req.body)

  console.log(course[0].id)
  fs.writeFile(`./views/pages/courses/course_${course[0].id}.ejs`, allData, function (err) {  
    if (err) throw err;  
    console.log('File is created successfully.');  
  });  

  res.redirect('/admin')
  // res.redirect(`/course/${course[0].id}`)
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
  return res.redirect('/admin')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})