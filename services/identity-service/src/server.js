
const express=require('express'), bcrypt=require('bcryptjs'), jwt=require('jsonwebtoken');
const db=require('/shared/db'); const {asyncHandler}=require('/shared/common');
const app=express(); app.use(express.json()); app.get('/health',(q,s)=>s.json({status:'ok',service:'identity'}));
app.post('/register',asyncHandler(async(req,res)=>{
 const {name,email,password}=req.body||{};
 if(!name||!email||!password||password.length<8) return res.status(400).json({error:'Name, valid email and password (8+ characters) required'});
 const hash=await bcrypt.hash(password,12);
 try { const r=await db.query('INSERT INTO identity.users(name,email,password_hash) VALUES($1,$2,$3) RETURNING id,name,email',[name,email.toLowerCase(),hash]); const u=r.rows[0]; await db.query('UPDATE trips.participants SET user_id=$1 WHERE lower(email)=lower($2) AND user_id IS NULL',[u.id,u.email]); const token=jwt.sign({id:u.id,email:u.email},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'8h'}); res.status(201).json({user:u,token}); }
 catch(e){ if(e.code==='23505') return res.status(409).json({error:'Email already registered'}); throw e; }
}));
app.post('/login',asyncHandler(async(req,res)=>{
 const {email,password}=req.body||{}; const r=await db.query('SELECT id,name,email,password_hash FROM identity.users WHERE email=$1',[String(email||'').toLowerCase()]);
 if(!r.rowCount||!await bcrypt.compare(password||'',r.rows[0].password_hash)) return res.status(401).json({error:'Invalid email or password'});
 const u=r.rows[0]; await db.query('UPDATE trips.participants SET user_id=$1 WHERE lower(email)=lower($2) AND user_id IS NULL',[u.id,u.email]); const token=jwt.sign({id:u.id,email:u.email},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'8h'}); res.json({user:{id:u.id,name:u.name,email:u.email},token});
}));
app.get('/me',(req,res)=>{const h=req.headers.authorization||'';try{res.json(jwt.verify(h.replace(/^Bearer /,''),process.env.JWT_SECRET))}catch{res.status(401).json({error:'Invalid token'})}});
app.listen(5101,'0.0.0.0',()=>console.log('Identity service 5101'));
