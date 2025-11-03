import { Component, inject, ViewChild } from '@angular/core';
import { AddRolesComponent } from '../add-roles/add-roles.component';
import { RoleService } from 'src/services/roles.service';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatPaginatorModule,
    MatSortModule,
    FormsModule
  ],
})
export class RolesComponent {
  displayedColumns: string[] = ['name', 'pages', 'features', 'actions'];
  roles: any[] = [];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  private roleService = inject(RoleService);
  private dialog = inject(MatDialog);
  private snack = inject(MatSnackBar);
   private toastr = inject(ToastrService);
  dataSource = new MatTableDataSource<any>([]);
  filterValue = '';

  ngOnInit(): void {
    this.loadRoles();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe({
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
  openRoleDialog(role?: any): void {
    const dialogRef = this.dialog.open(AddRolesComponent, {
      width: '400px',
      data: role ? { ...role } : null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.id) {
          this.roleService.updateRole(result.id, result).subscribe(() => this.loadRoles());
        } else {
          this.roleService.addRole(result).subscribe(() => this.loadRoles());
        }
      }
    });
  }

  deleteRole(id: number): void {
    if (confirm('Are you sure you want to delete this role?')) {
      this.roleService.deleteRole(id).subscribe({
        next: () => {
          this.toastr.success('Role deleted successfully!', 'Deleted');
          this.loadRoles();
        },
        error: () => {
          this.toastr.error('Failed to delete role. Please try again.', 'Error');
        }
      });
    }
  }
}
