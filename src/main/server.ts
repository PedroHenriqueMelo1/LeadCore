import app from './config/app'
import preflight from './preflight-check'

async function Main() {
   try {
    await preflight()

       
    app.listen(3333, () => console.log("Servidor is running at http://localhost:3333"))
   }
   catch(err: any) {
    console.log(err.message)
   }
}


Main()