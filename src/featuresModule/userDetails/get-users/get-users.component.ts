import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UsersService } from 'src/services/users.service';
import { AddUsersComponent } from '../add-users/add-users.component';
import { HasPermissionDirective } from 'src/directives/directives/has-permission.directive';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-get-users',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    HasPermissionDirective,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './get-users.component.html',
  styleUrls: ['./get-users.component.scss']
})
export class GetUsersComponent implements OnInit {
  users = [];
  displayedColumns: string[] = ['username', 'email', 'role', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  @ViewChild(MatSort) sort!: MatSort;
  private userService = inject(UsersService);
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
  private toastr = inject(ToastrService)
  filterValue = '';

  ngOnInit(): void {
    this.loadUsers();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: data => {
        this.dataSource.data = data;
      },
      error: err => {
        console.error('Failed to load roles', err);
      }
    });
  }

  applyFilter() {
    this.dataSource.filter = this.filterValue.trim().toLowerCase();
  }

  clearFilter() {
    this.filterValue = '';
    this.applyFilter();
  }


  openUserForm(userType: any): void {
    const isAdd = userType === 'add';
    const dialogRef = this.dialog.open(AddUsersComponent, {
      width: 'auto',
      data: isAdd ? null : userType
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        if (isAdd) {
          this.userService.addUser(result).subscribe(() => {
            this.snack.open('User added!', 'Close', { duration: 2000 });
            this.loadUsers();
          });
        } else {
          this.userService.updateUser(result).subscribe(() => {
            this.snack.open('User updated!', 'Close', { duration: 2000 });
            this.loadUsers();
          });
        }
      }
    });
  }

  delete(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.toastr.success('User deleted successfully!', 'Deleted');
          this.loadUsers();
        },
        error: () => {
          this.toastr.error('Failed to delete user. Please try again.', 'Error');
        }
      });
    }
  }

}
