const password = prompt('მოიფიქრე პაროლი:');

if (!password) {
    console.log('პაროლი არ ჩაწერე');
    alert('პაროლი არ ჩაწერე');
} else {
    const hasUpper = password !== password.toLowerCase();
    const hasSymbol =
        password.includes('!') ||
        password.includes('@') ||
        password.includes('#');

    console.log(`სიგრძე: ${password.length}`);
    console.log(`დიდი ასო: ${hasUpper}`);
    console.log(`სიმბოლო: ${hasSymbol}`);

    let strength = '';
    if (password.length < 8) {
        strength = 'სუსტი — მინიმუმ 8 სიმბოლო სჭირდება';
    } else if (password.length >= 12 && hasUpper && hasSymbol) {
        strength = 'ძლიერი';
    } else if (hasUpper || hasSymbol) {
        strength = 'საშუალო';
    } else {
        strength = 'სუსტი — დაამატე დიდი ასო ან სიმბოლო (! @ #)';
    }

    console.log(`შედეგი: ${strength}`);
    alert(`პაროლის სიძლიერე: ${strength}`);
}