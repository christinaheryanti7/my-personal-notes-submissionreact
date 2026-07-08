import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
      errorMessage: '' // State tambahan untuk menyimpan pesan error validasi (Advanced)
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const inputTitle = event.target.value;
    
    // [Skilled] Membatasi judul maksimal 50 karakter tanpa menggunakan atribut maxLength
    if (inputTitle.length <= 50) {
      this.setState({
        title: inputTitle
      });
    }
  }

  onBodyChangeEventHandler(event) {
    const inputBody = event.target.value;

    this.setState({
      body: inputBody
    }, () => {
      // [Advanced] Validasi real-time saat pengguna mengetik isi catatan
      if (this.state.body.length > 0 && this.state.body.length < 10) {
        this.setState({ errorMessage: 'Isi catatan minimal harus 10 karakter' });
      } else {
        this.setState({ errorMessage: '' });
      }
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    // [Advanced] Tolak submit ketika body kurang dari 10 karakter
    if (this.state.body.length < 10) {
      this.setState({ errorMessage: 'Isi catatan minimal harus 10 karakter' });
      return;
    }

    // [Basic] Panggil fungsi addNote dari props untuk mengirim data catatan baru
    this.props.onAddNote({
      title: this.state.title,
      body: this.state.body,
    });

    // [Basic] Reset form setelah submit berhasil
    this.setState({
      title: '',
      body: '',
      errorMessage: ''
    });
  }

  render() {
    // [Skilled] Hitung sisa karakter secara dinamis dari limit 50 karakter
    const remainingChars = 50 - this.state.title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] Tampilkan pesan error menggunakan elemen dengan class note-input__feedback--error */}
        {this.state.errorMessage && (
          <p className="note-input__feedback--error">
            {this.state.errorMessage}
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* [Skilled] Menampilkan sisa karakter secara dinamis */}
          <p
            className="note-input__title__char-limit"
            data-testid="note-input-title-remaining"
          >
            {remainingChars} karakter tersisa
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;