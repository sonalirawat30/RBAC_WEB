import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-roles',
  templateUrl: './add-roles.component.html',
  styleUrls: ['./add-roles.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    CommonModule
  ]
})
export class AddRolesComponent implements OnInit {
  roleForm!: FormGroup;
  availablePages = ['dashboard', 'users'];
  availableFeatures = ['add_user', 'edit_user', 'delete_user'];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddRolesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr : ToastrService
  ) { }

  ngOnInit(): void {
    this.roleForm = this.fb.group({
      id: [this.data?.id || this.generateRandomId()],
      name: [this.data?.name || '', Validators.required],
      permissions: this.fb.group({
        route: [this.data?.permissions?.route || []],
        permission: [this.data?.permissions?.permission || []]
      })
    });
  }

   private generateRandomId(): number {
    return Math.floor(Math.random() * 1000000); 
  }

  onSubmit(): void {
    if (this.roleForm.valid) {
      this.toastr.success('Role Created Successfully.', 'Success');
      this.dialogRef.close(this.roleForm.value);
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
