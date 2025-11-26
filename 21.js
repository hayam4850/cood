// دالة لتغيير القسم المعروض عند الضغط على زر التنقل
function toggleSection(id, btn){
    document.querySelectorAll('.pageContent').forEach(d => d.style.display='none'); // إخفاء كل الأقسام
    document.getElementById(id).style.display='block'; // عرض القسم المطلوب
    document.querySelectorAll('.circleBtn').forEach(b => b.classList.remove('active')); // إزالة تفعيل الأزرار
    btn.classList.add('active'); // تفعيل الزر الحالي
}

// دالة تسجيل الخروج
function logoutUser(){
    localStorage.removeItem('wa_current'); // إزالة بيانات المستخدم من التخزين المحلي
    window.location.href= "login.html"   // إعادة تحميل الصفحة
}

// دالة تحميل ملخص المستخدم
function loadSummary(){
    const user = JSON.parse(localStorage.getItem('wa_current')) || {}; // جلب بيانات المستخدم
    let balance = 0, totalIncome = 0, totalExpense = 0; // تعريف المتغيرات

    user.transactions?.forEach(t=>{
        if(t.type === 'income'){ 
            totalIncome += t.amount; // جمع الدخل
            balance += t.amount; // تحديث الرصيد
        } else {
            totalExpense += t.amount; // جمع المصروفات
            balance -= t.amount; // تحديث الرصيد
        }
    });

    // تحديث القيم في الصفحة
    document.getElementById('balance').innerText = balance;
    document.getElementById('totalIncome').innerText = totalIncome;
    document.getElementById('totalExpense').innerText = totalExpense;

    updateTransactionTable(); // تحديث جدول المعاملات
    updateInvestmentList(); // تحديث قائمة الاستثمارات
    updateGoalsList(); // تحديث قائمة الأهداف
}

// دالة لإضافة معاملة جديدة
function addTransaction(){
    const amount = parseFloat(prompt("أدخل المبلغ:")); // طلب المبلغ
    if(isNaN(amount)) return; // التأكد من أنه رقم

    const category = prompt("الفئة:"); // طلب الفئة
    const note = prompt("ملاحظات:"); // طلب ملاحظة
    const type = prompt("النوع (income=دخل / expense=مصروف):"); // طلب نوع المعاملة

    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    user.transactions = user.transactions || [];
    user.transactions.push({ amount, category, note, type, date: new Date().toLocaleDateString() }); // إضافة المعاملة

    localStorage.setItem('wa_current', JSON.stringify(user)); // حفظ البيانات
    loadSummary(); // تحديث الملخص
}

// دالة لتحديث جدول المعاملات
function updateTransactionTable(){
    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    const table = document.getElementById('transactionTable');
    table.innerHTML = "<tr><th>المبلغ</th><th>الفئة</th><th>التاريخ</th><th>ملاحظات</th></tr>"; // إعادة رأس الجدول

    user.transactions?.forEach(t=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${t.amount}</td><td>${t.category}</td><td>${t.date}</td><td>${t.note}</td>`;
        table.appendChild(tr); // إضافة الصف إلى الجدول
    });
}

// دالة لإضافة استثمار جديد
function addInvestment(){
    const name = prompt("اسم الاستثمار:"); 
    const amount = parseFloat(prompt("المبلغ:"));
    if(!name || isNaN(amount)) return;

    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    user.investments = user.investments || [];
    user.investments.push({ name, amount, date: new Date().toLocaleDateString() }); // إضافة الاستثمار

    localStorage.setItem('wa_current', JSON.stringify(user));
    updateInvestmentList(); // تحديث القائمة
}

// دالة لتحديث قائمة الاستثمارات
function updateInvestmentList(){
    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    const list = document.getElementById('investmentList');
    list.innerHTML = ""; // مسح القائمة القديمة

    user.investments?.forEach(inv=>{
        const li = document.createElement('li');
        li.innerText = `${inv.name} - ${inv.amount} (${inv.date})`;
        list.appendChild(li); // إضافة الاستثمار للقائمة
    });
}

// دالة لإضافة هدف جديد
function addGoal(){
    const name = prompt("اسم الهدف:");
    const target = parseFloat(prompt("المبلغ المستهدف:"));
    if(!name || isNaN(target)) return;

    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    user.goals = user.goals || [];
    user.goals.push({ name, target, saved: 0 }); // إضافة الهدف

    localStorage.setItem('wa_current', JSON.stringify(user));
    updateGoalsList(); // تحديث القائمة
}

// دالة لتحديث قائمة الأهداف
function updateGoalsList(){
    const user = JSON.parse(localStorage.getItem('wa_current')) || {};
    const list = document.getElementById('goalsList');
    list.innerHTML = "";

    user.goals?.forEach(goal=>{
        const li = document.createElement('li');
        li.innerText = `${goal.name} - المحفوظ: ${goal.saved} / ${goal.target}`;
        list.appendChild(li); // إضافة الهدف للقائمة
    });
}

// إعداد بطاقة الائتمان للتفاعل
const card = document.getElementById("card");

// عند التركيز على CVV، اقلب البطاقة لعرض الخلف
document.getElementById("cvv").addEventListener("focus",()=>card.style.transform="rotateY(180deg)");
// عند فقد التركيز على CVV، اقلب البطاقة للأمام
document.getElementById("cvv").addEventListener("blur",()=>card.style.transform="rotateY(0deg)");

// تحديث رقم البطاقة عند الإدخال
document.getElementById("number").addEventListener("input",e=>{
    const value = e.target.value.padEnd(16,'#').slice(0,16);
    Array.from(document.getElementById('card_number').children).forEach((s,i)=>s.innerText=value[i]);
});

// تحديث اسم صاحب البطاقة
document.getElementById("holder").addEventListener("input",e=>{
    document.getElementById('card_holder').innerText = e.target.value || "الاسم على البطاقة";
});

// تحديث تاريخ الانتهاء (شهر)
document.getElementById("expiration_month").addEventListener("change",e=>{
    document.getElementById('card_expires_month').innerText = e.target.value;
});

// تحديث تاريخ الانتهاء (سنة)
document.getElementById("expiration_year").addEventListener("change",e=>{
    document.getElementById('card_expires_year').innerText = e.target.value.slice(-2);
});

// تحديث CVV
document.getElementById("cvv").addEventListener("input",e=>{
    document.getElementById('card_cvv_field').innerText = e.target.value;
});

document.getElementById("cvv").addEventListener("input", e=>{
    document.getElementById('card_cvv_field').innerText = e.target.value; // عرض CVV
    
    // إذا وصل طول الرقم إلى 3 أو 4 (اعتمادًا على نوع البطاقة)، انتقل للصفحة crud.html
    if(e.target.value.length === 3 || e.target.value.length === 4){
        window.location.href = "crud.html"; // التحويل التلقائي للصفحة
    }
});


// تحميل البيانات عند فتح الصفحة
loadSummary();
