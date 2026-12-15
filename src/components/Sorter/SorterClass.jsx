import React, { Component } from "react";
import css from "./Sorter.module.css";


//? Підняття стану
//! Компонент-клас
export class Sorter extends Component {
  //! Локальний state компонента
  state = {
    inputSearchValue: this.props.inputSearchValue,
    radioButtonValue: this.props.radioButtonValue,
  };

  //! 🔄 Синхронізація локального state з props
  componentDidUpdate(prevProps) {
    if (prevProps.inputSearchValue !== this.props.inputSearchValue) {
      this.setState({
        inputSearchValue: this.props.inputSearchValue,
      });
    };
    if (prevProps.radioButtonValue !== this.props.radioButtonValue) {
      this.setState({
        radioButtonValue: this.props.radioButtonValue,
      });
    };
  };

  //! Обробник зміни значення inputSearch
  // handleChangeInputSearchValue = (event) => {
  //   const { value } = event.currentTarget;
  //   //! Зберігаємо значення inputSearch у state
  //   this.setState({
  //     inputSearchValue: value,
  //   });
  //   //! Передаємо event батьківському компоненту
  //   this.props.onHandleChangeInputSearchValue(event);
  // };

  //! Обробник зміни значення radioButton
  // handleChangeRadioButtonValue = (event) => {
  //   const { value } = event.currentTarget;
  //   //! Зберігаємо значення radioButton у state
  //   this.setState({
  //     radioButtonValue: value,
  //   });
  //   //! Передаємо event батьківському компоненту
  //   this.props.onHandleChangeRadioButtonValue(event);
  // };

  //! Загальний Обробник зміни значень inputSearch та radioButton
  handleChange = (event) => {
    const { name, value } = event.currentTarget;
    //! Зберігаємо значення inputSearch або radioButton у state
    this.setState({
      [name]: value,
    });
    //! Передаємо event батьківському компоненту
    name === "inputSearchValue"
      ? this.props.onHandleChangeInputSearchValue(event)
      : this.props.onHandleChangeRadioButtonValue(event)
  };


  render() {
    //! Деструктуризуємо state
    const {
      inputSearchValue,
      radioButtonValue,
    } = this.state;

    //! Деструктуризуємо props
    const {
      isCartOn, //! тригер: "якщо активна кнопка «Кошик»"
      numberOfSelectedModels, //! кількість обраних моделей
      inputSearchPlaceholder, //! значення placeholder для inputSearch
    } = this.props;

    return (
      <>
        {(!isCartOn || numberOfSelectedModels) &&
          <div className={css.searchBox}>
            <h3 className={css.formTitle}>
              Вибір параметра для пошуку/фільтрації:
            </h3>
            <form className={css.formRadioButton}>
              <label>
                <input
                  type="radio"
                  name="radioButtonValue"
                  value="brief"
                  checked={radioButtonValue === "brief"}
                  // onChange={this.handleChangeRadioButtonValue}
                  onChange={this.handleChange}
                />
                Назва
              </label>
              <label>
                <input
                  type="radio"
                  name="radioButtonValue"
                  value="nickname"
                  checked={radioButtonValue === "nickname"}
                  // onChange={this.handleChangeRadioButtonValue}
                  onChange={this.handleChange}
                />
                Прізвисько
              </label>
              <label>
                <input
                  type="radio"
                  name="radioButtonValue"
                  value="country"
                  checked={radioButtonValue === "country"}
                  // onChange={this.handleChangeRadioButtonValue}
                  onChange={this.handleChange}
                />
                Країна виробник
              </label>
              <label>
                <input
                  type="radio"
                  name="radioButtonValue"
                  value="year"
                  checked={radioButtonValue === "year"}
                  // onChange={this.handleChangeRadioButtonValue}
                  onChange={this.handleChange}
                />
                Рік випуску
              </label>
            </form>

            <input
              className={css.inputSearch}
              type="text"
              name="inputSearchValue"
              value={inputSearchValue}
              placeholder={inputSearchPlaceholder}
              // onChange={this.handleChangeInputSearchValue}
              onChange={this.handleChange}
            />
          </div>
        }
      </>
    );
  };
};
