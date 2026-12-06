import { useEffect, useReducer } from 'react';
import Swal from 'sweetalert2';
import { clubsReducer } from './reducer';
import { loadClubs, saveClubs } from './storage';
import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';

export default function App() {

  // useReducer — це React-хук для керування складним станом
  // через reducer, альтернатива useState.
  // dispatch — це функція, яка надсилає дію (action)
  // у reducer, щоб змінити стан.
  // useReducer спрацьовує один раз до першого рендерингу!
  const [clubs, dispatch] = useReducer(
    clubsReducer,
    [],
    () => loadClubs()
  );

  // У цьому випадку useEffect викликається під час кожної зміни сховища
  useEffect(() => {
    saveClubs(clubs);
  }, [clubs]);

  return (
    <div className="app">
      <h1>⚽ Футбольні клуби</h1>
      <ClubForm onAdd={club => {
        dispatch({ type: 'ADD_CLUB', payload: club });
        Swal.fire('Додано', 'Клуб додано', 'success');
      }} />
      <ClubList
        clubs={clubs}
        onUpdate={club => {
          dispatch({ type: 'UPDATE_CLUB', payload: club });
          Swal.fire('Оновлено', 'Клуб оновлено', 'success');
        }}
        onDelete={id => {
          Swal.fire({
            title: 'Видалити клуб?',
            showCancelButton: true,
            confirmButtonText: 'Так',
            cancelButtonText: 'Скасувати'
          }).then(r => {
            if (r.isConfirmed) {
              dispatch({ type: 'DELETE_CLUB', payload: id });
              Swal.fire('Видалено', 'Клуб видалено', 'success');
            }
          });
        }}
      />
    </div>
  );
}