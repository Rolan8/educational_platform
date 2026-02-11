const express = require('express')
const app = express()
const port = 3000
const db = require('./db/trend_courses')
const topicsData = require('./db/course_topics')
const usersData = require('./db/users')
const newsData = require('./db/news')
const path = require('path')
const fileUpload = require('express-fileupload');
const shablonCourse = require('./views/shablons/shabForCourse')
const fs = require('fs'); 
const bodyParser = require('body-parser');

const nodemailer = require('nodemailer');

app.use(bodyParser.urlencoded({ extended: true}));
app.use(bodyParser.json());
app.set('view engine', 'ejs')
// app.use(express.static(__dirname + '/public'));
app.use(express.static(path.join(__dirname, '/public')))
app.use(fileUpload({}));

// console.log(Math.round(Math.random(10)*100))
// __dirname = __dirname.replaceAll("\\",'/')

app.get('/', async (req, res) => {
  const courses = await db.getCourses();
  const topics = await topicsData.getTopics();
  res.format({
    html: ()=>{
      res.render('pages/Home.ejs',{
        courses:courses,
        topics:topics
      })
    }
  })
})


app.post('/addCourseCategory', async (req, res) => {

  req.body.categoryImage =  'categoryImage.'+ req.files.categoryImage.name.replace(/^.+\./, '');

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

  let rewriteInEnglish = transliterate(req.body.categoryName).toLocaleLowerCase().replace(/\s+/g,'_').trim();

  req.body.engCategory = rewriteInEnglish

  await topicsData.addTopic(req.body)

  fs.mkdir(`public/topics/categories/${rewriteInEnglish}`,
    (error) => { if (error) console.log(error); else console.log("Папка создана"); })


    req.files.categoryImage.mv(`public/topics/categories/${rewriteInEnglish}/categoryImage.` + req.files.categoryImage.name.replace(/^.+\./, ''));    

  fs.readFile('views/pages/courses/topics/shablons/mainShablon.txt', 'utf8', (err, data) => {  
    if (err) {  
    console.error('Error reading file:', err);  
    return;  
    }  
    fs.writeFile(`views/pages/courses/topics/${rewriteInEnglish}.ejs`,data,
    (error) => { if (error) console.log(error); else console.log("Файл категории создан"); })
    // console.log('File contents:', data);  

    });  

    res.redirect('/admin');
})


app.get('/topics/:param', async (req, res) => {
    const сourses = await db.getTopicCourses(req.params.param);
    // const сourses = await db.getTopicCourses('art_i_dizain');
    const topics = await topicsData.getTopics();
    const theTopic = await topicsData.getOneTopic(req.params.param)

    res.format({
      html: ()=>{
        res.render(`pages/courses/topics/${req.params.param}.ejs`,{
          courses:сourses,
          topics: topics,
          theTopic: theTopic
        })
      }
    })
})


app.get('/admin', async (req,res)=>{
  const courses = await db.getCourses();
  const topics = await topicsData.getTopics();
  res.format({
    html: ()=>{
      res.render('pages/Admin.ejs',{
        courses:courses,
        topics: topics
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
        `public/course/clientFiles/course_${courseId}/${fileTypes[counterFileTypes]}${req.files[i].name.substr(req.files[i].name.indexOf('.'))}`,
        (err) => {if (err) {console.error('Ошибка при переименовании файла:', err);return;}})
        counterFileTypes++
      }
  },1000)})
  // res.end()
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
  const courses = await db.getCoursesFromAuthor(course[0].author);
  const topics = await topicsData.getTopics();

  res.format({
    html: ()=>{
      res.render(`pages/courses/course_${req.params.id}.ejs`,
      {
        course:course,
        courses: courses,
        topics: topics
      })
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


app.post('/deleteTopic', async (req,res)=>{

  await topicsData.deleteTopic(req.body.deleteTopic);

  fs.unlink(`views/pages/courses/topics/${req.body.deleteTopic}.ejs`,function(err){
    if(err) return console.log(err);
    console.log('file deleted successfully');
  })

  fs.rm(`public/topics/categories/${req.body.deleteTopic}`, {recursive: true, force: true,}, function(err){
    if(err) return console.log(err);
    console.log('file deleted successfully');
})

  return res.redirect('/admin');
  
})


app.get('/reg-auth', async (req,res)=>{
  const topics = await topicsData.getTopics();
  res.format({
    html: ()=>{
      res.render('pages/RegAuth.ejs',{topics: topics})
    }
  })
})

app.post('/registration', async (req,res)=>{
  let users = await usersData.getUsers();
  try{
    let response = await fetch(`https://api.2ip.io/email/${req.body.userMail}?token=2ulla7clnav7uok2`)
    let mailExists = await response.json()
    if(mailExists.is_exist != true){
      res.send('Такого адреса электронной почты не существует')
    }
  }
  catch(error){
    console.log(error)
  }
    let usersFind = users.find(user => user.userMail === req.body.userMail)
    if(usersFind != undefined){
      res.send('Такой адрес электронной почты уже зарегистрирован в системе')
    }
    else{
      const transporter = nodemailer.createTransport({
        host: 'smtp.yandex.ru',
        port: 465,
        secure: true, // использовать SSL
        // pool: true,
        auth: {
          user: 'RolanS8',
          pass: 'ypunkgwshoxiufao' // или пароль приложения
        }
      });

      //RolanS8@yandex.ru

      let authCode = Math.round(Math.random(10)*100) +''+Math.round(Math.random(10)*100)
        // Настройки письма
      const mailOptions = {
        from: '"RolanS8@yandex.ru"',
        to: req.body.userMail,
        subject: 'Одноразовое письмо с кодом для подтверждение регистрации на платформе Zong',
        text: `Введите этот код для подтверждения регистрации ${authCode}`
      };
  
      // Отправляем письмо
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.log('Ошибка отправки:', error);
        } else {
          console.log('Письмо отправлено:', info.messageId);
        }
      });


    // const topics = await topicsData.getTopics();
    // res.format({
    //   html: ()=>{
    //     res.render('pages/RegAuth.ejs',{topics: topics})
    //   }
    // })

      await usersData.addUser(req.body);
      // await usersData.getOneUser(req.body);
      // res.send('Вы успешно зарегистрировались')
      // res.redirect(`/lk?email=${req.body.userMail}`)

      const topics = await topicsData.getTopics();
      const courses = await db.getCourses();
      res.format({
        html:()=>{
          res.render('pages/lk.ejs',{user:req.body, topics, courses})
        }
      })
    }
  }
)

app.get('/lk', async (req,res)=>{
  const topics = await topicsData.getTopics();
  const courses = await db.getCourses();
  res.format({
    html: ()=>{
      res.render('pages/lk.ejs',{topics, courses})
    }
  })
})

app.get('/news', async (req,res)=>{
  const topics = await topicsData.getTopics();
  const courses = await db.getCourses();
  const news = await newsData.getNews()
  res.format({
    html: ()=>{
      res.render('pages/news.ejs',{topics, courses, news})
    }
  })
})

app.post('/addNews', async (req,res)=>{

  req.body.newsDate =  req.body.newsDate.split('-').reverse().join('.')

  await newsData.addNews(req.body)

  const news = await newsData.getNews()

  req.files.newsImage.mv(`public/news/images/newsImages/newsImage_${news[news.length-1].id}.${req.files.newsImage.name.replace(/^.+\./, '')}`);

  fs.readFile('views/pages/news/shablons/newsShablon.ejs', 'utf8', (err, data) => {  
    if (err) {console.error('Error reading file:', err); return;}

  fs.writeFile(`views/pages/news/news_${news[news.length-1].id}.ejs`,data,
    (error) => { if (error) console.log(error); else console.log("Файл категории создан"); })
    });  

})

// app.get('/news/:id', async (req,res)=>{
//   res.format({
//     html: ()=>{
//       res.render(`pages/courses/course_${req.params.id}.ejs`,
//       {
//         course:course,
//         courses: courses,
//         topics: topics
//       })
//     }
//   })
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})