import './index.css';
import { StartBtn } from './components/Button/Button'
import { PlayerInputLine } from './components/PlayerInputLine/PlauerInputLine';
import { Board } from './components/Board/Board';

function TicTacToe() {

  return (
    <>
      <div className="container">
        <h2>Jogo da Velha</h2>

        <PlayerInputLine player='1'/>
        <PlayerInputLine player='2'/>

        <StartBtn />

        <Board />
      </div>
    </>
  )
}

export default TicTacToe
