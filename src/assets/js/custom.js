document.addEventListener('DOMContentLoaded', () => {
    fetch('/data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            const users = data.users;
            const userTableBody = document.querySelector('#user-table-body');

            if (userTableBody) {
                users.forEach(user => {
                    const row = document.createElement('tr');
                    
                    let statusClass = '';
                    switch(user.status.toLowerCase()) {
                        case 'active':
                            statusClass = 'text-success';
                            break;
                        case 'inactive':
                            statusClass = 'text-danger';
                            break;
                        case 'pending':
                            statusClass = 'text-warning';
                            break;
                    }

                    row.innerHTML = `
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td><span class="badge bg-light-${statusClass.split('-')[1]}">${user.status}</span></td>
                    `;
                    userTableBody.appendChild(row);
                });
            }
        })
        .catch(error => {
            console.error('There has been a problem with your fetch operation:', error);
        });
});