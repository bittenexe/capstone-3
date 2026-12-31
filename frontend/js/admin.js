'use strict';

const byId = id => document.getElementById(id);
const editor = byId('editor');
const form = byId('editForm');
const fields = form.elements;
const api = axios.create({baseURL:config.baseUrl, timeout:15000});
const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
let products = [];
let categories = [];
let operation;
let saving = false;

function adminSession() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user?.token && ['ADMIN','ROLE_ADMIN'].includes(user.role)) return user;
    location.replace('index.html#home');
    return null;
}

function notice(message, failed = false) {
    byId('notice').textContent = message;
    byId('notice').classList.toggle('failed', failed);
}

function categoryOptions(select, prompt) {
    select.replaceChildren(new Option(prompt, ''));
    for (const category of categories) {
        select.add(new Option(category.name, category.categoryId));
    }
}

function addRow(table, values, item, type) {
    const row = table.insertRow();
    for (const value of values) row.insertCell().textContent = value ?? '';
    const actions = row.insertCell();
    for (const action of ['Edit','Delete']) {
        const button = document.createElement('button');
        button.textContent = action;
        button.setAttribute('aria-label', action + ' ' + item.name);
        if (action === 'Delete') button.className = 'danger';
        button.onclick = () => openEditor(type, action, item);
        actions.append(button);
    }
}

function renderProducts() {
    const query = byId('find').value.trim().toLowerCase();
    const filter = byId('filterCategory').value;
    const rows = byId('productRows');
    rows.replaceChildren();
    for (const p of products) {
        if (filter && String(p.categoryId) !== filter) continue;
        if (!p.name.toLowerCase().includes(query) && String(p.productId) !== query) continue;
        const category = categories.find(c => c.categoryId === p.categoryId);
        addRow(rows, [p.productId, p.name, category?.name || 'Unassigned',
            dollars.format(p.price), p.stock], p, 'Product');
    }
    byId('count').textContent = rows.rows.length + ' of ' + products.length;
    if (!rows.rows.length) {
        const cell = rows.insertRow().insertCell();
        cell.colSpan = 6;
        cell.textContent = products.length ? 'No matching products.' : 'No products yet.';
    }
}

async function refresh(success = '') {
    const filter = byId('filterCategory');
    const selected = filter.value;
    byId('retry').hidden = true;
    notice(success || 'Loading catalogue...');
    try {
        const [items, groups] = await Promise.all([api.get('/products'),api.get('/categories')]);
        products = items.data;
        categories = groups.data;
        categoryOptions(filter, 'All categories');
        if (categories.some(c => String(c.categoryId) === selected)) filter.value = selected;
        renderProducts();
        const rows = byId('categoryRows');
        rows.replaceChildren();
        for (const c of categories) {
            const count = products.filter(p => p.categoryId === c.categoryId).length;
            addRow(rows, [c.categoryId,c.name,c.description,count], c, 'Category');
        }
        byId('manager').hidden = false;
        notice(success);
        if (location.hash === '#categories') byId('categories').scrollIntoView();
    } catch {
        byId('manager').hidden = true;
        byId('retry').hidden = false;
        notice((success ? success + ' ' : '') + 'Could not load the catalogue. Check the server and reload.', true);
    }
}

function openEditor(type, action, item = {}) {
    if (!adminSession() || saving) return;
    const product = type === 'Product';
    const deleting = action === 'Delete';
    if (product && !deleting && !categories.length) {
        notice('Add a category before adding a product.', true);
        return;
    }
    if (!product && deleting && products.some(p => p.categoryId === item.categoryId)) {
        notice('Move the products in ' + item.name + ' to another category before deleting it.', true);
        return;
    }
    operation = {type, action, id:product ? item.productId : item.categoryId};
    form.reset();
    byId('heading').textContent = action + ' ' + type;
    byId('error').textContent = '';
    byId('fields').hidden = byId('fields').disabled = deleting;
    byId('productFields').hidden = byId('productFields').disabled = !product;
    byId('question').hidden = !deleting;
    byId('question').textContent = 'Delete "' + item.name + '"? This cannot be undone.';
    byId('save').textContent = deleting ? 'Delete' : 'Save';
    byId('save').classList.toggle('danger',deleting);
    categoryOptions(fields.categoryId, 'Select category');
    for (const key of ['name','description','categoryId','subCategory','price','stock','imageUrl']) {
        fields[key].value = item[key] ?? '';
    }
    fields.featured.checked = !!item.featured;
    editor.showModal();
    (deleting ? byId('cancel') : fields.name).focus();
}

function payload(product) {
    const data = {name:fields.name.value.trim(), description:fields.description.value};
    if (product) Object.assign(data, {
        categoryId:Number(fields.categoryId.value), price:fields.price.valueAsNumber,
        stock:fields.stock.valueAsNumber, subCategory:fields.subCategory.value,
        imageUrl:fields.imageUrl.value.trim(), featured:fields.featured.checked
    });
    return data;
}

form.onsubmit = async event => {
    event.preventDefault();
    const user = adminSession();
    if (!user || saving) return;
    const {type,action,id} = operation;
    const product = type === 'Product';
    const method = {Add:'post',Edit:'put',Delete:'delete'}[action];
    const url = (product ? '/products' : '/categories') + (action === 'Add' ? '' : '/' + id);
    saving = byId('save').disabled = byId('cancel').disabled = true;
    byId('error').textContent = '';
    try {
        await api.request({url,method,headers:{Authorization:'Bearer ' + user.token},
            data:action === 'Delete' ? undefined : payload(product)});
        editor.close();
        if (product) {
            byId('find').value = '';
            byId('filterCategory').value = '';
        }
        await refresh(type + (action === 'Delete' ? ' deleted.' : ' saved.'));
    } catch (error) {
        const messages = {
            400:'Check the field values and try again.',
            401:'Your session expired. Log in again.',
            403:'Access denied. Sign in again as an administrator.',
            404:'Record not found. Reload the catalogue.',
            409:'Another record conflicts with this change. Check related items.'
        };
        byId('error').textContent = messages[error.response?.status] ||
            'Could not confirm the change. Reload the catalogue before trying again.';
    } finally {
        saving = byId('save').disabled = byId('cancel').disabled = false;
    }
};

editor.oncancel = event => { if (saving) event.preventDefault(); };
byId('cancel').onclick = () => editor.close();
byId('addProduct').onclick = () => openEditor('Product','Add');
byId('addCategory').onclick = () => openEditor('Category','Add');
byId('find').oninput = renderProducts;
byId('filterCategory').onchange = renderProducts;
byId('retry').onclick = () => refresh();
window.addEventListener('storage', adminSession);
window.addEventListener('pageshow', event => {
    if (event.persisted && adminSession()) refresh();
});
if (adminSession()) refresh();
