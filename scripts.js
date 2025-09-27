const messagesList = document.getElementById('messages-list');

function addMessage() {
    const note1 = document.getElementById('note1').value;
    document.getElementById('note1').value = '';
    const note2 = document.getElementById('note2').value;
    document.getElementById('note2').value = '';
    //prompt("Note1: " + note1 + "\nNote2: " + note2);
    const message = document.getElementById('message').value;
    document.getElementById('message').value = '';
    const priorities = document.getElementById('priorities').value;
    document.getElementById('priorities').value = '';
  
    const messageDivItem = document.createElement('div');
    messageDivItem.className = 'message-item';
    messageDivItem.innerHTML = `
        <p><strong>Message:</strong>` + message + `</p>
        <p><strong>Priorities:</strong> ${priorities}</p>
        <p><strong>Note1:</strong> ${note1}</p>
        <p><strong>Note2:</strong> ${note2}</p>
        <hr>
    `;
    messagesList.append(messageDivItem);
    

}