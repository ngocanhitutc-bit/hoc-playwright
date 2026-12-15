export const VIEC = {
    muaSua: 'Mua sữa',
    hocPlaywright: 'Học playwright'
}

export const LOC = {
    activeLink: 'Active',
    allLink: 'All'
}

export const BIENNOTFOUND = ['0','-1','abc'];

export const BIENBADREQUEST = [
    {moTa: 'việc phải có tên', data: {completed: false, userId: 1 } }, 
    {moTa: 'tên rỗng cũng như không có tên',  data: {title: '', completed: false, userId: 1 }},
    {moTa: 'completed phải là đúng/sai', data: {title: 'Mua sữa', completed: 'có', userId: 1 }}
];