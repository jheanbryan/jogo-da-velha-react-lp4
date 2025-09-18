import './PlayerInputLine.css';

export function PlayerInputLine({ player }: { player: string }) {
  return (
    <div className='player-div'>
      <span className='player-name'>Jogador {player}:</span>
      <input type="text" placeholder={`Digite o nome do jogador`} className='player-name-input'/>
    </div>
  );
}
