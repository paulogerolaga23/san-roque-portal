const [message, setMessage] = useState('');
const [submitted, setSubmitted] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!message.trim()) return;

  try {
    const response = await fetch('http://localhost/portal-backend/saveFeedback.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (data.status === 'success') {
      setSubmitted(true);
      setMessage('');
    } else {
      alert('Error: ' + data.message);
    }
  } catch (err) {
    alert('Network error: ' + err.message);
  }
};
