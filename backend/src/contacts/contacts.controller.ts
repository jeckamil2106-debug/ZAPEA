import {
  Body,
  Controller,
  ForbiddenException,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { ContactsService } from './contacts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@UseGuards(JwtAuthGuard)
@Controller('contacts')
export class ContactsController {
  constructor(
    private readonly contactsService: ContactsService,
  ) {}

  private verificarAdministrador(req: any) {
    if (req.user?.role !== 'ADMIN') {
      throw new ForbiddenException(
        'Solo un administrador puede administrar los contactos',
      );
    }
  }

  @Post()
  create(@Body() data: CreateContactDto, @Req() req: any) {
    this.verificarAdministrador(req);
    return this.contactsService.create(data);
  }

  @Get()
  findAll(@Req() req: any) {
    this.verificarAdministrador(req);
    return this.contactsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    this.verificarAdministrador(req);
    return this.contactsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: UpdateContactDto,
    @Req() req: any,
  ) {
    this.verificarAdministrador(req);
    return this.contactsService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    this.verificarAdministrador(req);
    return this.contactsService.remove(id);
  }
}