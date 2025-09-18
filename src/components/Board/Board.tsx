import Square from '../Square/Square';
import './Board.css'

export function Board() {
  

  return (
    <div className="board">
        <div className='col'>
            <Square />
            <Square />
            <Square />
        </div>

        <div className='col'>
            <Square />
            <Square />
            <Square />
        </div>

        <div className='col'>
            <Square />
            <Square />
            <Square />
        </div>
    </div>
  );
}
