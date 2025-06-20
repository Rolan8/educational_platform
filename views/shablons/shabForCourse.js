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
            <title>Document</title>
        </head>
        <body>
               <h1 style="text-align: center;">${body.title}</h1>
               <h2>${body.preTitle}</h2> 
               <b>${body.team}</b>
               <span>${body.starCount}</span>
               <span>${body.feedbackCount}</span>
               <span>${body.price}</span>
        </body>
        </html>
        `
    )
}

module.exports = shabPage;