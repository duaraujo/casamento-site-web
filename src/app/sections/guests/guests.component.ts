import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GuestDialogComponent } from './guest-dialog/guest-dialog.component';
import { GuestService } from './service/guest.service';
import { ConfirmDialogComponent } from 'src/app/shared/confirm-dialog/confirm-dialog.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

export interface Guest {
  id?: number;
  name: string;
  email?: string;
  phone?: string;
  companions: number;
  isConfirmed: boolean;
}

@Component({
  selector: 'app-guests',
  templateUrl: './guests.component.html',
  styleUrls: ['./guests.component.scss'],
})
export class GuestsComponent {
  guests: Guest[] = [];
  dataSource = new MatTableDataSource<Guest>();
  filteredGuests: Guest[] = [];
  displayedColumns = [
    'id',
    'name',
    'email',
    'phone',
    'companions',
    'isConfirmed',
    'acoes',
  ];
  searchTerm: string = '';
  filterConfirmed: string = ''; // "all", "confirmed", "notConfirmed"
  sortOption: string = 'id'; // ou 'name'

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private guestService: GuestService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadGuests();
    this.dataSource.sort = this.sort;

  }

  loadGuestss() {
    this.guestService.getAll().subscribe((guests) => {
      this.guests = guests;
      this.filteredGuests = guests;
    });
  }

  loadGuests() {
    this.guestService.getAll().subscribe((guests) => {
      this.guests = guests;
      this.dataSource.data = guests;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.applyFilters();
    });
  }

  applyFilters() {
  const term = this.searchTerm.trim().toLowerCase();
  const confirmedFilter = this.filterConfirmed;

  // 1. Aplica filtros
  let filtered = this.guests.filter((guest) => {
    const matchesTerm =
      guest.name?.toLowerCase().includes(term) ||
      guest.email?.toLowerCase().includes(term) ||
      guest.phone?.toLowerCase().includes(term);

    const matchesConfirmation =
      confirmedFilter === 'confirmed'
        ? guest.isConfirmed
        : confirmedFilter === 'notConfirmed'
        ? !guest.isConfirmed
        : true;

    return matchesTerm && matchesConfirmation;
  });

  // 2. Aplica ordenação manual
  filtered = filtered.sort((a, b) => {
    if (this.sortOption === 'name') {
      return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
    }
    return (a.id || 0) - (b.id || 0); // fallback se `id` for undefined
  });

  // 3. Atualiza dataSource
  this.dataSource.data = filtered;

  // 4. Reinicia a página do paginator
  if (this.dataSource.paginator) {
    this.dataSource.paginator.firstPage();
  }
}


  onSearchChange() {
    this.applyFilters();
  }

  onSortChange(sortBy: string) {
    this.sortOption = sortBy;
    this.applyFilters();
  }

  onConfirmedFilterChange(value: string) {
    this.filterConfirmed = value;
    this.applyFilters();
  }

  filterGuests() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredGuests = this.guests;
      return;
    }
    this.filteredGuests = this.guests.filter(
      (guest) =>
        guest.name?.toLowerCase().includes(term) ||
        guest.email?.toLowerCase().includes(term) ||
        guest.phone?.toLowerCase().includes(term)
    );
  }

  openNewGuestDialog() {
    const dialogRef = this.dialog.open(GuestDialogComponent, {
      width: '95vw',
      maxWidth: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.guestService.create(result).subscribe({
          next: (guest) => {
            this.snackBar.open('Convidado cadastrado com sucesso!', 'Fechar', {
              duration: 2500,
            });
            this.loadGuests(); // Atualize sua listagem
          },
          error: () => {
            this.snackBar.open('Erro ao cadastrar convidado', 'Fechar', {
              duration: 2500,
            });
          },
        });
      } else {
        this.snackBar.open('Cadastro cancelado', 'Fechar', { duration: 1500 });
      }
    });
  }

  editGuest(guest: Guest) {
    const dialogRef = this.dialog.open(GuestDialogComponent, {
      width: '95vw',
      maxWidth: '400px',
      data: { ...guest }, // envia os dados atuais para o dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.guestService.update(guest.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Convidado atualizado com sucesso!', 'Fechar', {
              duration: 2500,
            });
            this.loadGuests();
          },
          error: () => {
            this.snackBar.open('Erro ao atualizar convidado', 'Fechar', {
              duration: 2500,
            });
          },
        });
      }
    });
  }

  deleteGuest(guest: Guest) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Confirmar exclusão',
        message: `Deseja realmente excluir o convidado "${guest.name}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;

      this.guestService.delete(guest.id!).subscribe({
        next: () => {
          this.snackBar.open('Convidado excluído com sucesso!', 'Fechar', {
            duration: 2500,
          });
          this.loadGuests();
        },
        error: () => {
          this.snackBar.open('Erro ao excluir convidado', 'Fechar', {
            duration: 2500,
          });
        },
      });
    });
  }
}
