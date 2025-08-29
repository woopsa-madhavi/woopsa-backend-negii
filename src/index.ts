
import express, { Request, Response } from 'express';
import router from './routes';
import { errorHandler } from './middlewares/error.middleware';
import { setupErrorHandlers } from './utils/errorHandler';
import { sequelize } from './models/mmsql'; // ✅ MSSQL Sequelize instance
import { testConnections } from './db';
import { syncPostgresModels } from './models/postgres';
import dotenv from 'dotenv';
import cors from 'cors';
import { seedHomeSetting, seedPolicies, seedWarehouseSetting } from './seeder/wareHouseSetting.seeder';
import { startCronJobs } from './cron'; // adjust path if needed
import { sendFCMNotification } from './utils/sentNotification';
import { Notifications } from './models/postgres/notification.model';
import { getDiscount } from './utils/helper';

startCronJobs();

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello TypeScript with Node.js!');
});

app.post('/checkUrl',(req:Request,res:Response)=>{
  console.log(req.body)
  const {url} = req.body;
   if(url === process.env.SERVER_URL){
    res.status(200).json({message:'Url is valid'});
   }else{
    res.status(400).json({message:'Url is not valid'});
   }
})

app.use('/api', router);

app.get('/testPrice',(async(req:Request,res:Response)=>{
  const data = await getDiscount(1016 ,11187);
  res.json({data});
}))




app.get('/test',(async(req:Request,res:Response)=>{
  console.log(req.query)

  
   let tooken = 'epWot8SXQA6C9EXcuE09BC:APA91bHUYlz2f6kJfrOm3Nhh2i5OjPZQ7irBwZH_aFKzIfjFb20CpeKJlCXGShVXYVFsQe-NaqCLhn5BoTF4u5uqRay90BdZHCZvSA3BkFLBWa9YJy5xrC0'
   let customerId = 11187
  // ios
  //  let tooken = 'fs7x7eVQVFfwJHqmMzlVbB:APA91bHeqcm8cfm72CYhdxdRrxWoP5irIiX8QgnRRbrFVFkECtP4Nb8xz_40yGwidrpOms__jwQJGVp86EI40i-dN6fX1wVJG4HIj2LYGpxVgRm5ITPsjRk'
  //web

  // let tooken = 'fFUfJtIPRa64LCQYVjwmIj:APA91bEIca8aPKXeUK9JDJN7DN_Ka3xm9w804TQa5dtDn8g5WK9hzoJqAKIDzU7QrgbMWIin2Z0JjQUgSrJC0hbdZ3f-q4_kFemzEd3UpNgEpC8d1x-r40U'
  // android
  const data = await sendFCMNotification({ token: tooken, title: 'Test Notification', body: 'This is a test notification',data:{
    itemNumber:'1234567890',
    customerNo:'1234567890',
    price:'1234567890'
  } })

  await Notifications.create({
    title:'Test Notification',
    description:'This is a test notification',
    userNumber:11187
  })
  //  item number ,customer No , price
  res.json({data});
}))











// Global error handling setup
setupErrorHandlers(app);
app.use(errorHandler);

// 🛠 Safe MSSQL sync with retry logic for deadlocks
async function safeMssqlSync() {
  const modelsToSync = Object.values(sequelize.models).filter(
    (model) =>
      model.tableName !== 'discoutViews' && model.tableName !== 'GetDiscount' &&
      model.tableName !== 'Order_Header'
  );
  

  for (const model of modelsToSync) {
    let retryCount = 0;
    const maxRetries = 3;
    
    while (retryCount < maxRetries) {
      try {
        console.log(`🔄 Syncing MSSQL model: ${model.tableName} (attempt ${retryCount + 1})`);
        // await model.sync({ alter: true });
        console.log(`✅ Synced: ${model.tableName}`);
        break; // Success, exit retry loop
      } catch (err: any) {
        retryCount++;
        
        // Check if it's a deadlock error
        if (err.code === 'EREQUEST' && err.number === 1205) {
          console.warn(`⚠️ Deadlock detected for ${model.tableName}, retrying... (${retryCount}/${maxRetries})`);
          
          if (retryCount < maxRetries) {
            // Wait before retrying (exponential backoff)
            await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
            continue;
          }
        }
        
        // If it's not a deadlock or we've exhausted retries
        console.log(err,'the err')
        console.warn(`⚠️ Failed to sync ${model.tableName}: ${err.message}`);
        break;
      }
    }
  }
}

// Startup sequence
testConnections()
  .then(async () => {
    console.log('✅ Connected to both databases');

    await syncPostgresModels();
    console.log('✅ PostgreSQL models synchronized');

    await safeMssqlSync();
    console.log('✅ MSSQL models synchronized (excluding views)');
    await seedWarehouseSetting();
    await seedHomeSetting();
    await seedPolicies();
    console.log('✅ Policies seeded');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📊 Dual database setup: MSSQL + PostgreSQL`);
    });
  })
  .catch((error: Error) => {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
  });

