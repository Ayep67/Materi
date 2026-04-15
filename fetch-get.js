let output = '';

    data.forEach(mhs => {
        output += `
            <ul>
                <li>NPM : ${mhs.npm}</li>
                <li>Nama : ${mhs.nama}</li>
                <li>IPK : ${mhs.ipk}</li>
            </ul>
            <hr>
        `;
    });

    document.getElementById('data-mhs').innerHTML = output;