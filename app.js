
const {Telegraf}=require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hii Welcome back!! How can i help you??')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.880,77.020)
})
bot.launch();
console.log("bot started")