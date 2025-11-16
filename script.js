const voteForm = document.getElementById('voteForm');

const presidentVotes = {
  Vithull: 0,
  Vibin: 0,
  Sanjay: 0
};

const secretaryVotes = {
  Sathish: 0,
  Surya: 0,
  Sethukamal: 0
};

voteForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const president = document.querySelector('input[name="president"]:checked');
  const secretary = document.querySelector('input[name="secretary"]:checked');

  if (president && secretary) {
    presidentVotes[president.value]++;
    secretaryVotes[secretary.value]++;
    updateResults();
    alert(`Vote submitted for ${president.value} (President) and ${secretary.value} (Secretary).`);
  } else {
    alert("Please vote for both positions.");
  }
});

function updateResults() {
  document.getElementById('vithullCount').textContent = presidentVotes.Vithull;
  document.getElementById('vibinCount').textContent = presidentVotes.Vibin;
  document.getElementById('sanjayCount').textContent = presidentVotes.Sanjay;

  document.getElementById('sathishCount').textContent = secretaryVotes.Sathish;
  document.getElementById('suryaCount').textContent = secretaryVotes.Surya;
  document.getElementById('sethukamalCount').textContent = secretaryVotes.Sethukamal;
}